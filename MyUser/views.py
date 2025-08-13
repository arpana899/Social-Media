from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import LoginSerializers, RegisterSerializers

# Create your views here.
@api_view(['GET'])
def greeting(request):
    return Response({"message": "Hello, world "})

@api_view(['POST'])
def user_greeting(request):
    username = request.data.get("username")
    return Response({"message":f"Hello, {username}"})

@api_view(['POST'])
def check_eligible(request):

    age = request.data.get("age")
    username = request.data.get("username")
    

    if age >= 18:
        return Response({"message":f"is eligible, {age},{username}"})
    else:
        return Response({"message":f"not eligible, {age}, {username}"})
    
@api_view(['POST'])
def register(request):
    data = request.data
    email=data.get("email")
    if not email:
        return Response({"error":"Email is required"}, status=400)
    serializers = RegisterSerializers(data=data) #serializer ma haleko data lai
    if serializers.is_valid():
        serializers.create(validated_data=serializers.validated_data)
    
        return Response({"message": "User registered successfully"})
    return Response(serializers.errors, status=400)


    



