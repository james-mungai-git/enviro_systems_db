from django.contrib import admin
from .models import Project

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['name', 'client', 'location', 'status', 'created_at']
    list_filter = ['status']
    list_editable = ['status']  # admin can change status directly from the list
    readonly_fields = ['client', 'created_at']