from django.db import models
from django.conf import settings
import os
from datetime import datetime

def group_image_path(instance, filename):
    """Generate file path for uploaded group images"""
    now = datetime.now()
    date_path = now.strftime('%Y/%m/%d')
    ext = filename.split('.')[-1]
    new_filename = f"{now.strftime('%H%M%S')}_{instance.uploader.id}.{ext}"
    return os.path.join('group_images', date_path, new_filename)

class GroupImage(models.Model):
    """Model for storing uploaded group images"""
    image = models.ImageField(upload_to=group_image_path)
    title = models.CharField(max_length=255, blank=True)
    uploader = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='uploaded_images'
    )
    upload_date = models.DateTimeField(auto_now_add=True)
    processing_status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('processing', 'Processing'),
            ('completed', 'Completed'),
            ('failed', 'Failed')
        ],
        default='pending'
    )
    processing_message = models.TextField(blank=True)
    
    class Meta:
        ordering = ['-upload_date']
    
    def __str__(self):
        return f"{self.title or 'Untitled'} - {self.upload_date.strftime('%Y-%m-%d')}"
    
    def get_tagged_users(self):
        """Get all users tagged in this image"""
        matches = self.face_matches.all()
        return [match.user for match in matches]

class UserGalleryImage(models.Model):
    """Model to associate users with images they appear in"""
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='gallery_images'
    )
    group_image = models.ForeignKey(
        GroupImage,
        on_delete=models.CASCADE,
        related_name='in_galleries'
    )
    added_date = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('user', 'group_image')
        ordering = ['-added_date']
    
    def __str__(self):
        return f"{self.user} in {self.group_image}"