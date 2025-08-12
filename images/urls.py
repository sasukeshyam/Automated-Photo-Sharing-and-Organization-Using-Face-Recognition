from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import GroupImageViewSet, UserGalleryViewSet

router = DefaultRouter()
router.register(r'group', GroupImageViewSet, basename='group-image')
router.register(r'gallery', UserGalleryViewSet, basename='user-gallery')

app_name = 'images'

urlpatterns = [
    path('', include(router.urls)),
]