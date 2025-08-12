from django.db import models
from django.conf import settings
from images.models import GroupImage

class FaceMatch(models.Model):
    """Model for storing face recognition matches"""
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='face_matches'
    )
    group_image = models.ForeignKey(
        GroupImage,
        on_delete=models.CASCADE,
        related_name='face_matches'
    )
    confidence = models.FloatField(
        help_text="Confidence score of the face match (0.0 to 1.0)"
    )
    face_location = models.JSONField(
        help_text="Coordinates of the face in the image [top, right, bottom, left]"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('user', 'group_image', 'face_location')
        ordering = ['-confidence']
    
    def __str__(self):
        return f"{self.user} in {self.group_image} ({self.confidence:.2f})"