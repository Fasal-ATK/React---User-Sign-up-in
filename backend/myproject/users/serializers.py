from rest_framework import serializers
from django.contrib.auth import authenticate
from django.contrib.auth.models import User

# SignupSerializer - Handles new user registration
class SignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        password = validated_data.pop('password')  
        user = User.objects.create_user(**validated_data) 
        user.set_password(password) 
        user.save()
        return user
    
# LoginSerializer - Handles user login
class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()

    def validate(self, data):
        user = authenticate(username=data['username'], password=data['password'])
        if not user:
            raise serializers.ValidationError("Invalid username or password")
        if not user.is_active:  # Ensure user is active
            raise serializers.ValidationError("This account is inactive.")
        return user

# UserSerializer - To serialize user data
class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'is_active', 'is_staff']
