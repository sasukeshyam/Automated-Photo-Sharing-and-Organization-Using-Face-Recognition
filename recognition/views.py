from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import FaceMatch
from .serializers import FaceMatchSerializer

class FaceMatchViewSet(viewsets.ReadOnlyModelViewSet):
    """Viewset for face matches"""
    serializer_class = FaceMatchSerializer
    
    def get_queryset(self):
        """Filter face matches based on user role"""
        user = self.request.user
        if user.is_admin or user.is_staff:
            return FaceMatch.objects.all()
        return FaceMatch.objects.filter(user=user)
    
    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Get statistics about face matches"""
        user = request.user
        if user.is_admin or user.is_staff:
            total_images = FaceMatch.objects.values('group_image').distinct().count()
            total_users = FaceMatch.objects.values('user').distinct().count()
            total_matches = FaceMatch.objects.count()
        else:
            total_images = FaceMatch.objects.filter(user=user).values('group_image').distinct().count()
            total_matches = FaceMatch.objects.filter(user=user).count()
            total_users = 1
            
        return Response({
            'total_images': total_images,
            'total_users': total_users,
            'total_matches': total_matches
        })