from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.authentication import JWTAuthentication
from django.contrib.auth.models import User
from rest_framework.exceptions import PermissionDenied
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.exceptions import ValidationError
from .serializers import SignupSerializer, LoginSerializer, UserSerializer

# SignupView - Handles user registration
class SignupView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()  # Save the validated user data
            return Response({'message': 'User created successfully!'}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# LoginView - Handles user login
class LoginView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data
            refresh = RefreshToken.for_user(user)
            print(user.profile_image.url)
            return Response({
                'message': 'Login successful!',
                'access': str(refresh.access_token),
                'refresh': str(refresh),
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'profile_image':user.profile_image.url if user.profile_image else None,
                }
            }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# AdminLoginView - Handles admin login
class AdminLoginView(APIView):
    permission_classes = [AllowAny]
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data
            if not user.is_staff:
                raise ValidationError("You are not authorized to access this resource.")
            
            refresh = RefreshToken.for_user(user)
            return Response({
                'message': 'Admin login successful!',
                'access': str(refresh.access_token),
                'refresh': str(refresh),
                'admin': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                }
            }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# AdminUserListView - To list all users for the admin
class AdminUserListView(APIView):
    permission_classes = [IsAuthenticated]  # Ensure the user is authenticated
    authentication_classes = [JWTAuthentication]  # Use JWT for authentication
    
    def get(self, request):
        if not request.user.is_staff:
            raise PermissionDenied("You are not authorized to access this resource.")
        # Fetch all users from the database
        users = User.objects.filter(is_staff=False)
        # Serialize the user data
        serializer = UserSerializer(users, many=True)
        # Return the serialized data
        return Response(serializer.data, status=status.HTTP_200_OK)


# AdminDeleteUserView - Handles deleting a user
class AdminDeleteUserView(APIView):
    permission_classes = [IsAuthenticated]  # Ensure the user is authenticated
    authentication_classes = [JWTAuthentication]  # Use JWT for authentication
    
    def delete(self, request, user_id):
        if not request.user.is_staff:
            raise PermissionDenied("You are not authorized to access this resource.")
        try:
            user = User.objects.get(id=user_id)
            user.delete()
            return Response({'message': 'User deleted successfully!'}, status=status.HTTP_200_OK)

        except User.DoesNotExist:
            return Response({'error': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)


# AdminEditUserView - Handles editing user details
class AdminEditUserView(APIView):
    permission_classes = [IsAuthenticated]  # Ensure the user is authenticated
    authentication_classes = [JWTAuthentication]  # Use JWT for authentication
    
    def put(self, request, user_id):
        # Check if the user is an admin
        if not request.user.is_staff:
            raise PermissionDenied("You are not authorized to access this resource.")
        
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({'error': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)

        # Update user details
        username = request.data.get('username', user.username)
        email = request.data.get('email', user.email)
        password = request.data.get('password', None)

        # Ensure email uniqueness
        if User.objects.filter(email=email).exclude(id=user_id).exists():
            raise ValidationError({'email': 'This email is already registered.'})

        user.username = username
        user.email = email
        if password:
            user.set_password(password)  # Securely set the password
        user.save()

        return Response({'message': 'User updated successfully!'}, status=status.HTTP_200_OK)
    

class UpdateProfileView(APIView):
    permission_classes = [IsAuthenticated] 
    authentication_classes = [JWTAuthentication] 
    def put(self, request):
        user = request.user
        # Check if the user is trying to upload an image
        profile_image = request.FILES.get('profile_image', None)
        if profile_image:
            # Update the user's profile image
            user.profile_image = profile_image
            user.save()
            return Response(
                {'profile_image_url': user.profile_image.url},
                status=status.HTTP_200_OK
            )
        return Response({'error': 'No image provided'}, status=status.HTTP_400_BAD_REQUEST)