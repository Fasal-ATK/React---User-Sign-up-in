from django.urls import path
from .views import SignupView, LoginView, AdminLoginView, AdminUserListView, AdminDeleteUserView, AdminEditUserView,UpdateProfileView

urlpatterns = [
    path('signup/', SignupView.as_view()),
    path('login/', LoginView.as_view()),
    path('admin/login/', AdminLoginView.as_view()),
    path('admin/users/', AdminUserListView.as_view()),
    path('admin/users/delete/<int:user_id>/', AdminDeleteUserView.as_view()),
    path('admin/users/edit/<int:user_id>/', AdminEditUserView.as_view()),  
    path('update-profile/', UpdateProfileView.as_view(), name='update-profile'),
]
