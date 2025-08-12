from rest_framework import serializers
from .models import GroupImage, UserGalleryImage
from users.serializers import UserSerializer

class GroupImageSerializer(serializers.ModelSerializer):
    """Serializer for group images"""
    uploader = UserSerializer(read_only=True)
    uploader_id = serializers.IntegerField(write_only=True, required=False)
    tagged_users_count = serializers.SerializerMethodField()
    
    class Meta:
        model = GroupImage
        fields = ('id', 'image', 'title', 'uploader', 'uploader_id', 
                  'upload_date', 'processing_status', 'processing_message',
                  'tagged_users_count')
        read_only_fields = ('upload_date', 'processing_status', 'processing_message')
    
    def get_tagged_users_count(self, obj):
        return obj.in_galleries.count()
    
    def create(self, validated_data):
        validated_data['uploader'] = self.context['request'].user
        if 'uploader_id' in validated_data:
            validated_data.pop('uploader_id')
        return super().create(validated_data)

class UserGalleryImageSerializer(serializers.ModelSerializer):
    """Serializer for user gallery images"""
    group_image = GroupImageSerializer(read_only=True)
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = UserGalleryImage
        fields = ('id', 'user', 'group_image', 'added_date')
        read_only_fields = ('added_date',)