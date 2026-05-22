from django.shortcuts import get_object_or_404 
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.contrib.auth.models import User, Group
from rest_framework.permissions import BasePermission
from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Contact, Project, Profile
from rest_framework.permissions import BasePermission
from django.core.mail import send_mail
from django.shortcuts import render, redirect
from django.core.mail import send_mail
from django.conf import settings
from .forms import ContactForm, ProjectForm, ProjectStatusForm, UserUpdateForm, ProfileUpdateForm
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework import status
from django.contrib import messages


def home(request):
    return render(request, 'home/home.html')

def about(request):
    return render(request, 'about/about.html')

def services(request):
    return render(request, 'services/environmental-impact-assessment.html')

def regulatory(request):
    return render(request, 'compliance/regulatory_and_compliance.html')

def projects(request):
    return render(request, 'projects/projects.html')

def partners(request):
    return render(request, 'partners/partners.html')

def contact(request):
    return render(request, 'contact/contact.html')

def contact_success(request):
    return render(request, 'contact/contact_success.html')

def register(request):
    return render(request, 'registration/register.html')

def login_page(request):
    return render(request, 'registration/login.html')


class IsOwnerOrManagerOrAdmin(BasePermission):
    def has_object_permission(self, request, view, obj):
        if obj.owner == request.user:
            return True
        if request.user.groups.filter(name='manager').exists():
            return True
        if request.user.is_staff or request.user.is_superuser:
            return True
        return False


@receiver(post_save, sender=User)
def add_default_group(sender, instance, created, **kwargs):
    if created:
        user_group, _ = Group.objects.get_or_create(name='user')
        instance.groups.add(user_group)


@api_view(['POST', 'DELETE'])
@permission_classes([IsAdminUser])
def groups(request):
    username = request.data.get('username')
    group_name = request.data.get('group_name')

    if not username or not group_name:
        return Response({'message': 'username and group name are required'}, status.HTTP_400_BAD_REQUEST)

    user = get_object_or_404(User, username=username)
    group, created = Group.objects.get_or_create(name=group_name)

    if group_name.lower() == 'manager' and not request.user.is_staff:
        return Response({'message': 'only admins can add/remove users from manager group'})

    if request.method == 'POST':
        group.user_set.add(user)
        return Response({'message': f'{username} has been added to {group_name} group'}, status.HTTP_200_OK)

    elif request.method == 'DELETE':
        group.user_set.remove(user)
        return Response({'message': f'{username} has been removed from {group_name} group'}, status.HTTP_200_OK)

    else:
        return Response({'message': 'both user name and group name are required'})


class IsManager(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user and
            request.user.is_authenticated and
            request.user.groups.filter(name='manager').exists()
        )


class IsUser(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user and
            request.user.is_authenticated and
            request.user.groups.filter(name='user').exists()
        )


def contact_view(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)

        if form.is_valid():
            data = form.cleaned_data
            owner = request.user if request.user.is_authenticated else None

            contact = Contact.objects.create(
                full_name=data['full_name'],
                email=data['email'],
                subject=data['subject'],
                message=data['message'],
                owner=owner
            )

            send_mail(
                subject=f"New Contact: {contact.subject}",
                message=f"""
                You have a new message from your website contact form:

                Name: {contact.full_name}
                Email: {contact.email}

                Message:
                {contact.message}
                """,
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=['murigi750@gmail.com'],
                fail_silently=False,
            )

            send_mail(
                subject="We received your inquiry",
                message=f"Hi {contact.full_name},\n\n"
                        "Thank you for contacting Enviro Systems Company Limited. "
                        "We will respond shortly.",
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[contact.email],
                fail_silently=True,
            )

            return redirect('contact_success')

    else:
        form = ContactForm()

    return render(request, 'contact/contact.html', {'form': form})


def submit_project_page(request):
    token_key = request.COOKIES.get('authToken')

    if not token_key:
        return redirect('signin')

    try:
        token = Token.objects.get(key=token_key)
        user = token.user
    except Token.DoesNotExist:
        return redirect('signin')

    if request.method == 'POST':
        form = ProjectForm(request.POST, request.FILES)
        if form.is_valid():
            project = form.save(commit=False)
            project.client = user
            project.save()
            return redirect('my_projects')
    else:
        form = ProjectForm()

    return render(request, 'projects/submit_project.html', {'form': form})


def update_project_status(request, project_id):
    token_key = request.COOKIES.get('authToken')

    if not token_key:
        return redirect('signin')

    try:
        token = Token.objects.get(key=token_key)
        user = token.user
    except Token.DoesNotExist:
        return redirect('signin')

    if not user.is_staff:
        return redirect('home')

    project = Project.objects.get(id=project_id)

    if request.method == 'POST':
        form = ProjectStatusForm(request.POST, instance=project)
        if form.is_valid():
            form.save()
            return redirect('admin_projects')
    else:
        form = ProjectStatusForm(instance=project)

    return render(request, 'projects/update_status.html', {
        'form': form,
        'project': project
    })


def user_projects_page(request):
    token_key = request.COOKIES.get('authToken')

    if not token_key:
        return redirect('signin')

    try:
        token = Token.objects.get(key=token_key)
        user = token.user
    except Token.DoesNotExist:
        return redirect('signin')

    if request.method == 'POST':
        project_id = request.POST.get('project_id')
        action = request.POST.get('action')
        if action == 'delete':
            try:
                project = Project.objects.get(id=project_id, client=user)
                project.delete()
                messages.success(request, "Project deleted successfully!")
            except Project.DoesNotExist:
                messages.error(request, "Project not found.")
        return redirect('my_projects')

    projects = Project.objects.filter(client=user).order_by('-created_at')
    return render(request, 'projects/my_projects.html', {'projects': projects})


def admin_projects(request):
    token_key = request.COOKIES.get('authToken')

    if not token_key:
        return redirect('signin')

    try:
        token = Token.objects.get(key=token_key)
        user = token.user
    except Token.DoesNotExist:
        return redirect('signin')

    if not user.is_staff:
        return redirect('home')

    status_filter = request.GET.get('status', '')
    projects = Project.objects.all().order_by('-created_at')

    if status_filter:
        projects = projects.filter(status=status_filter)

    if request.method == 'POST':
        project_id = request.POST.get('project_id')
        action = request.POST.get('action')

        try:
            project = Project.objects.get(id=project_id)
        except Project.DoesNotExist:
            messages.error(request, "Project not found.")
            return redirect('admin_projects')

        if action == 'update_status':
            form = ProjectStatusForm(request.POST, instance=project)
            if form.is_valid():
                form.save()
                messages.success(request, f"Status for '{project.name}' updated!")

        elif action == 'delete':
            project_name = project.name
            project.delete()
            messages.success(request, f"Project '{project_name}' deleted successfully!")

        return redirect('admin_projects')

    return render(request, 'projects/admin_projects.html', {
        'projects': projects,
        'status_filter': status_filter
    })


# ── Profile view ─────────────────────────────────────────────
def profile_view(request):
    token_key = request.COOKIES.get('authToken')

    if not token_key:
        return redirect('signin')

    try:
        token = Token.objects.get(key=token_key)
        user = token.user
    except Token.DoesNotExist:
        return redirect('signin')

    # Get or create profile in case signal didn't fire for older users
    profile, _ = Profile.objects.get_or_create(user=user)

    if request.method == 'POST':
        user_form = UserUpdateForm(request.POST, instance=user)
        profile_form = ProfileUpdateForm(request.POST, instance=profile)

        if user_form.is_valid() and profile_form.is_valid():
            user_form.save()
            profile_form.save()
            messages.success(request, 'Your profile has been updated successfully.')
            return redirect('profile')
    else:
        user_form = UserUpdateForm(instance=user)
        profile_form = ProfileUpdateForm(instance=profile)

    projects = Project.objects.filter(client=user).order_by('-created_at')

    return render(request, 'profile/profile.html', {
        'user_form': user_form,
        'profile_form': profile_form,
        'projects': projects,
        'user': user,
    })


def logout_view(request):
    response = redirect('signin')
    response.delete_cookie('authToken')
    return response