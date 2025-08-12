from rest_framework import serializers
from .models import FaceMatch
from users.serializers import UserSerializer
from images.serializers import GroupImageSerializer

class FaceMatchSerializer(serializers.ModelSerializer):
    """Serializer for face matches"""
    user = UserSerializer(read_only=True)
    group_image = GroupImageSerializer(read_only=True)
    
    class Meta:
        model = FaceMatch
        fields = ('id', 'user', 'group_image', 'confidence', 'face_location', 'created_at')
        read_only_fields = ('created_at',)