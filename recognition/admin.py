from django.contrib import admin
from .models import FaceMatch

@admin.register(FaceMatch)
class FaceMatchAdmin(admin.ModelAdmin):
    list_display = ('user', 'group_image', 'confidence', 'created_at')
    list_filter = ('created_at', 'confidence')
    search_fields = ('user__email', 'user__full_name', 'group_image__title')