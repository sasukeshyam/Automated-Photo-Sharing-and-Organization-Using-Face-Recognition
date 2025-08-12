from django.contrib.auth.forms import UserCreationForm as BaseUserCreationForm
from django.contrib.auth.forms import UserChangeForm as BaseUserChangeForm
from .models import User

class UserCreationForm(BaseUserCreationForm):
    class Meta:
        model = User
        fields = ('email', 'full_name', 'username', 'profile_picture')

class UserChangeForm(BaseUserChangeForm):
    class Meta:
        model = User
        fields = ('email', 'full_name', 'username', 'profile_picture')