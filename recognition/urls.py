from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FaceMatchViewSet

router = DefaultRouter()
router.register(r'matches', FaceMatchViewSet, basename='face-match')

app_name = 'recognition'

urlpatterns = [
    path('', include(router.urls)),
]