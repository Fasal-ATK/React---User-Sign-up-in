from django.contrib.auth.models import User
from django.db import models

# Add profile image to the existing user model
User.add_to_class('profile_image', models.ImageField(upload_to='profile_pictures/',default='default_profile.jpg'))