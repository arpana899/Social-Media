from django.urls import path
from MyUser.views import greeting, user_greeting, check_eligible, register

urlpatterns = [
    path('greeting/', greeting, name='greeting'),  # api path/ function based view / name
    path('user_greeting/', user_greeting, name='user_greeting'),
    path('check_eligible/', check_eligible, name='check_eligible'),
    path('register/', register,name='register'),
]