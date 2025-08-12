from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils.translation import gettext_lazy as _
from django.conf import settings
import os

def user_profile_path(instance, filename):
    """Generate file path for user profile pictures"""
    ext = filename.split('.')[-1]
    filename = f"{instance.id}_profile.{ext}"
    return os.path.join('profiles', filename)

class User(AbstractUser):
    """Custom user model with profile picture"""
    full_name = models.CharField(_('full name'), max_length=150, blank=True)
    email = models.EmailField(_('email address'), unique=True)
    profile_picture = models.ImageField(
        upload_to=user_profile_path,
        null=True,
        blank=True,
        verbose_name=_('profile picture')
    )
    face_encoding = models.BinaryField(null=True, blank=True)
    is_admin = models.BooleanField(default=False)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'full_name']
    
    def __str__(self):
        return self.full_name or self.username