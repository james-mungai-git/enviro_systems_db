from django import forms
from django.core.validators import EmailValidator
from django.contrib.auth.models import User
from .models import Project, Profile


class ContactForm(forms.Form):
    full_name = forms.CharField(max_length=100)
    email = forms.CharField(validators=[EmailValidator()])
    subject = forms.CharField(max_length=200)
    message = forms.CharField(max_length=1000)


class ProjectForm(forms.ModelForm):
    class Meta:
        model = Project
        fields = [
            'name',
            'location',
            'description',
            'project_brief',
            'additional_documents',
        ]
        widgets = {
            'name': forms.TextInput(attrs={
                'placeholder': 'Project Name',
                'class': 'form-input'
            }),
            'location': forms.TextInput(attrs={
                'placeholder': 'Project Location',
                'class': 'form-input'
            }),
            'description': forms.Textarea(attrs={
                'placeholder': 'Describe your project...',
                'class': 'form-input',
                'rows': 5
            }),
            'project_brief': forms.ClearableFileInput(attrs={
                'class': 'form-input'
            }),
            'additional_documents': forms.ClearableFileInput(attrs={
                'class': 'form-input'
            }),
        }


class ProjectStatusForm(forms.ModelForm):
    class Meta:
        model = Project
        fields = ['status']
        widgets = {
            'status': forms.Select(attrs={
                'class': 'form-input'
            })
        }


# --- Profile Forms ---

class UserUpdateForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'email']
        widgets = {
            'first_name': forms.TextInput(attrs={
                'class': 'form-input',
                'placeholder': 'First Name'
            }),
            'last_name': forms.TextInput(attrs={
                'class': 'form-input',
                'placeholder': 'Last Name'
            }),
            'email': forms.EmailInput(attrs={
                'class': 'form-input',
                'placeholder': 'Email Address'
            }),
        }


class ProfileUpdateForm(forms.ModelForm):
    class Meta:
        model = Profile
        fields = ['subscribed_to_alerts']
        widgets = {
            'subscribed_to_alerts': forms.CheckboxInput(attrs={
                'class': 'form-check-input'
            }),
        }