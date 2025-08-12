from django.contrib import admin
from .models import GroupImage, UserGalleryImage

@admin.register(GroupImage)
class GroupImageAdmin(admin.ModelAdmin):
    list_display = ('title', 'uploader', 'upload_date', 'processing_status')
    list_filter = ('processing_status', 'upload_date')
    search_fields = ('title', 'uploader__email', 'uploader__full_name')
    date_hierarchy = 'upload_date'

@admin.register(UserGalleryImage)
class UserGalleryImageAdmin(admin.ModelAdmin):
    list_display = ('user', 'group_image', 'added_date')
    list_filter = ('added_date',)
    search_fields = ('user__email', 'user__full_name', 'group_image__title')