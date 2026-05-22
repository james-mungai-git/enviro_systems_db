from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import contact_view, submit_project_page
from . import views

router = DefaultRouter()

urlpatterns = [
    # Djoser URLs
    path('auth/', include('djoser.urls')),
    path('auth/', include('djoser.urls.authtoken')),  # token auth not jwt

    # API endpoints
    path('api/', include(router.urls)),

    # Page URLs
    path('', views.home, name='home'),
    path('home/', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('services/', views.services, name='services'),
    path('regulatory/', views.regulatory, name='regulatory'),
    path('projects/', views.projects, name='projects'),
    path('my-projects/', views.user_projects_page, name='my_projects'),
    path('submit-project/', views.submit_project_page, name='submit_project'),
    path('admin_projects/', views.admin_projects, name='admin_projects'),
    path('projects/<int:project_id>/update-status/', views.update_project_status, name='update_project_status'),
    path('partners/', views.partners, name='partners'),
    path('contact/', contact_view, name='contact'),
    path('contact/success/', views.contact_success, name='contact_success'),
    path('register/', views.register, name='register'),
    path('signin/', views.login_page, name='signin'),
    path('logout/', views.logout_view, name='logout'),
    path('profile/', views.profile_view, name='profile'),
]