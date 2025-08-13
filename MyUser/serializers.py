from rest_framework import serializers
from .models import UserProfile
from django.contrib.auth.models import User


class UserProfileSerializers(serializers.Serializer):
    username = serializers.CharField(source='user.username')
    email = serializers.EmailField(source='user.email', required=True)
    password = serializers.CharField(write_only=True, source='user.password')
    


class UserRegisterSerializers(serializers.Serializer):
    name = serializers.CharField()
    age = serializers.IntegerField()
    password = serializers.CharField()



class RegisterSerializers(serializers.Serializer):
    name = serializers.CharField()
    age = serializers.IntegerField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    
    def create(self, validated_data):
        user = User(
            username=validated_data['name'],
            email = validated_data['email']
        )
        user.set_password(validated_data['password'])
        user.save()

        profile = UserProfile.objects.create(
            user=user,
            age=validated_data['age']
        )
        return profile

class LoginSerializers(serializers.Serializer):
    class Meta:
          model = UserProfile
          fields = ['Email', 'Password']

     

    def create(self, validated_data):
        user_data = validated_data.pop('user') #pop= removing array last value
        user = User(
            username=validated_data['username'],
            email=validated_data['email']
    )

        user.set_password(validated_data['password']) #hash the password
        user.save()

        profile = UserProfile.objects.create(user=user, **validated_data) #orm
        return user
