"""
Face recognition processing tasks
"""
import os
import numpy as np
import cv2
from django.conf import settings
from django.db import transaction
from .face_detection import detect_and_encode_faces, compare_faces

def process_profile_image(user):
    """
    Process a user's profile image and extract face encoding
    
    Args:
        user: User object with profile_picture
    
    Returns:
        bool: True if successful, False otherwise
    """
    if not user.profile_picture:
        return False
    
    try:
        # Load and encode the face from profile picture
        image_path = user.profile_picture.path
        face_encodings, face_locations = detect_and_encode_faces(image_path)
        
        if not face_encodings:
            return False
        
        # Use the first face if multiple faces are detected
        face_encoding = face_encodings[0]
        
        # Convert face encoding to bytes for storage
        encoding_bytes = face_encoding.tobytes()
        
        # Update user with face encoding
        user.face_encoding = encoding_bytes
        user.save(update_fields=['face_encoding'])
        
        return True
    except Exception as e:
        print(f"Error processing profile image: {e}")
        return False

def process_new_user_face(user_id):
    """
    Process a new user's face and match against existing group images
    
    Args:
        user_id: ID of the newly registered user
    """
    from users.models import User
    from images.models import GroupImage, UserGalleryImage
    from .models import FaceMatch
    
    try:
        user = User.objects.get(id=user_id)
        
        # Process the user's profile picture
        success = process_profile_image(user)
        if not success:
            return
        
        # If face encoding was successful, match against all existing group images
        if user.face_encoding:
            face_encoding = np.frombuffer(user.face_encoding, dtype=np.float64)
            
            # Get all group images
            group_images = GroupImage.objects.filter(processing_status='completed')
            
            for group_image in group_images:
                # Load and process the group image
                image_path = group_image.image.path
                face_encodings, face_locations = detect_and_encode_faces(image_path)
                
                if not face_encodings:
                    continue
                
                # Compare with user's face encoding
                matches, distances = compare_faces(face_encoding, face_encodings)
                
                # Process matches
                for i, (match, distance) in enumerate(zip(matches, distances)):
                    if match:
                        confidence = 1.0 - float(distance)
                        # Create a face match
                        with transaction.atomic():
                            face_match = FaceMatch.objects.create(
                                user=user,
                                group_image=group_image,
                                confidence=confidence,
                                face_location=face_locations[i]
                            )
                            
                            # Add to user's gallery
                            UserGalleryImage.objects.get_or_create(
                                user=user,
                                group_image=group_image
                            )
    except Exception as e:
        print(f"Error processing new user face: {e}")

def process_image(image_id):
    """
    Process a newly uploaded group image and match against all users
    
    Args:
        image_id: ID of the uploaded group image
    """
    from users.models import User
    from images.models import GroupImage, UserGalleryImage
    from .models import FaceMatch
    
    try:
        group_image = GroupImage.objects.get(id=image_id)
        
        # Update status to processing
        group_image.processing_status = 'processing'
        group_image.save(update_fields=['processing_status'])
        
        # Load and process the image
        image_path = group_image.image.path
        face_encodings, face_locations = detect_and_encode_faces(image_path)
        
        if not face_encodings:
            group_image.processing_status = 'completed'
            group_image.processing_message = 'No faces detected in image'
            group_image.save(update_fields=['processing_status', 'processing_message'])
            return
        
        # Get all users with face encodings
        users = User.objects.exclude(face_encoding__isnull=True)
        
        # Matches found counter
        matches_found = 0
        
        # For each user, compare their face with all detected faces
        for user in users:
            user_encoding = np.frombuffer(user.face_encoding, dtype=np.float64)
            
            # Compare faces
            matches, distances = compare_faces(user_encoding, face_encodings)
            
            # Process matches
            for i, (match, distance) in enumerate(zip(matches, distances)):
                if match:
                    confidence = 1.0 - float(distance)
                    matches_found += 1
                    
                    # Create a face match
                    with transaction.atomic():
                        face_match = FaceMatch.objects.create(
                            user=user,
                            group_image=group_image,
                            confidence=confidence,
                            face_location=face_locations[i]
                        )
                        
                        # Add to user's gallery
                        UserGalleryImage.objects.get_or_create(
                            user=user,
                            group_image=group_image
                        )
        
        # Update status to completed
        group_image.processing_status = 'completed'
        group_image.processing_message = f'Processed successfully. Found {matches_found} matches.'
        group_image.save(update_fields=['processing_status', 'processing_message'])
        
    except Exception as e:
        if group_image:
            group_image.processing_status = 'failed'
            group_image.processing_message = f'Error processing: {str(e)}'
            group_image.save(update_fields=['processing_status', 'processing_message'])
        print(f"Error processing image: {e}")