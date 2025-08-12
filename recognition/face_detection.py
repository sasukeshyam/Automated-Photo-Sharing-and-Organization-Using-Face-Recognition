import dlib
import cv2
import numpy as np
from sklearn.cluster import DBSCAN
import os
from django.conf import settings

# Initialize the face detection models
detector = dlib.get_frontal_face_detector()
predictor = dlib.shape_predictor(os.path.join(settings.BASE_DIR, "recognition/models/shape_predictor_68_face_landmarks.dat"))
face_rec_model = dlib.face_recognition_model_v1(os.path.join(settings.BASE_DIR, "recognition/models/dlib_face_recognition_resnet_model_v1.dat"))

def detect_and_encode_faces(image_path):
    """Detect and encode faces in an image."""
    image = cv2.imread(image_path)
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    faces = detector(gray)
    
    face_encodings = []
    face_locations = []
    for face in faces:
        shape = predictor(gray, face)
        face_encoding = face_rec_model.compute_face_descriptor(image, shape)
        face_encodings.append(np.array(face_encoding))
        face_locations.append([face.top(), face.right(), face.bottom(), face.left()])
    
    return face_encodings, face_locations

def compare_faces(known_encoding, face_encodings, tolerance=0.6):
    """Compare face encodings to find matches."""
    if len(face_encodings) == 0:
        return []
    
    distances = np.linalg.norm(np.array(face_encodings) - known_encoding, axis=1)
    return list(distances <= tolerance), distances