from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import GroupImage, UserGalleryImage
from .serializers import GroupImageSerializer, UserGalleryImageSerializer
from recognition.tasks import process_image

class GroupImageViewSet(viewsets.ModelViewSet):
    """Viewset for group images"""
    serializer_class = GroupImageSerializer
    permission_classes = [permissions.IsAuthenticated]  #added extra
    
    def get_queryset(self):
        """Filter images based on user role"""
        user = self.request.user
        if user.is_admin or user.is_staff:
            return GroupImage.objects.all()
        return GroupImage.objects.filter(uploader=user)
    
    def perform_create(self, serializer):
        """Handle image upload and trigger face recognition"""
        print("Authenticated User: ", self.request.user)  # added to Check if this is correctly populated
        image = serializer.save()
        # Trigger face recognition processing
        process_image(image.id)

class UserGalleryViewSet(viewsets.ReadOnlyModelViewSet):
    """Viewset for user's gallery"""
    serializer_class = UserGalleryImageSerializer
    
    def get_queryset(self):
        """Get images associated with the current user"""
        return UserGalleryImage.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['get'])
    def count(self, request):
        """Get count of images in user's gallery"""
        count = self.get_queryset().count()
        return Response({'count': count})