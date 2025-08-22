# from django.shortcuts import render
# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# # from .serializers import LoginSerializers,UserRegSerializer, UserSerializer
# from .serializers import LoginSerializers, UserRegisterSerializers, UserProfileSerializers, UserSerializer
# from django.contrib.auth.models import User
# from rest_framework.decorators import api_view, permission_classes
# from rest_framework.permissions import AllowAny, IsAuthenticated



# @api_view(['GET'])
# @permission_classes([AllowAny])
# def greeting(request):
#     return Response({"message":"Hello"})

# # Create your views here.
# @api_view(['GET'])
# def greeting(request):
#     return Response({"message": "Hello, world "})

# @api_view(['POST'])
# def user_greeting(request):
#     username = request.data.get("username")
#     return Response({"message":f"Hello, {username}"})

# @api_view(['POST'])
# def check_eligible(request):

#     age = request.data.get("age")
#     username = request.data.get("username")
    

#     if age >= 18:
#         return Response({"message":f"is eligible, {age},{username}"})
#     else:
#         return Response({"message":f"not eligible, {age}, {username}"})
    
# @api_view(['POST'])
# def register(request):
#     data = request.data
#     email=data.get("email")
#     if not email:
#         return Response({"error":"Email is required"}, status=400)
#     serializers = UserRegisterSerializers(data=data) #serializer ma haleko data lai
#     if serializers.is_valid():
#         print(serializers)
#         if serializers.is_valid():
#             print("valid")
#             serializers.save()   #save le create lai overide garxa
#         # serializers.create(validated_data=serializers.validated_data)
    
#         return Response({"message": "User registered successfully"})
#     return Response(serializers.errors, status=400)

# @api_view(["GET"])
# def get_all_users(request):
#     user = User.objects.all()
#     serializer= UserSerializer(user, many=True)
#     return Response(serializer.data)

# @api_view(['GET'])
# def get_by_id(request, user_id):
#     user= User.objects.get(id=user_id)
#     serializer = UserSerializer(user)
#     return  Response(serializer.data)

# @api_view(['GET'])
# def get_by_name(request, username):
#     user = User.objects.get(username=username)
#     serializer = UserSerializer(user)
#     return Response(serializer.data)


# @api_view(['POST'])
# def filter_by_username(request):
#     username = request.data.get("username")
#     if not username:
#         return Response({"error": "Username is required"}, status=400)
#     user_data=User.objects.filter(username=username).first()
#     serializers = UserSerializer(user_data)
#     return Response({"data":serializers.data})
   



    


from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth.models import User
from .serializers import RegisterSerializer, LoginSerializer, UserSerializer
from django.shortcuts import get_object_or_404


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        return Response(serializer.validated_data, status=200)
    return Response(serializer.errors, status=400)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_all_users(request):
    users = User.objects.all()
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_by_id(request, user_id):
    # Get the user object or return 404 if not found
    user = get_object_or_404(User, id=user_id)
    serializer = UserSerializer(user)
    return Response(serializer.data)


