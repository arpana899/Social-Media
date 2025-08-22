# from rest_framework import serializers
# from .models import UserProfile
# from django.contrib.auth.models import User


# class UserProfileSerializers(serializers.Serializer):
#     # source means the value is taken from the related user object

#     username = serializers.CharField(source='user.username')
#     email = serializers.EmailField(source='user.email', required=True)
#     password = serializers.CharField(write_only=True, source='user.password')
    


# class UserRegisterSerializers(serializers.Serializer):
#     name = serializers.CharField()
#     age = serializers.IntegerField()
#     password = serializers.CharField()
#     class Meta:
#         model = User
#         fields = ['name', 'email', 'password']



# class UserRegSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = User
#         fields = ['username', 'email', 'password']


#         # # validated_data is a dictionary of input data that has already been checked/validated
#     def create(self, validated_data):
#       username = validated_data.pop('username')  # get username and remove from dict
#       email = validated_data.pop('email')        # get email and remove from dict
#       password = validated_data.pop('password')  # get password and remove from dict
    
#       user = User(username=username, email=email)  # create new User instance
#       user.set_password(password)                  # hash the password
#       user.save()                                  # save User to database
    
#       profile = UserProfile.objects.create(       # Django’s ORM way to create and save a new record in the UserProfile table at the same time.
#         user=user,                               # link to User
#         **validated_data                          # include remaining data for profile
#     )
    
#       return profile 









# class LoginSerializers(serializers.Serializer):
#     class Meta:
#           model = UserProfile
#           fields = ['Email', 'Password']

     

#     def create(self, validated_data):
#         user_data = validated_data.pop('user') #pop= removing array last value
#         user = User(
#             username=validated_data['username'],
#             email=validated_data['email']
#     )

#         user.set_password(validated_data['password']) #hash the password
#         user.save()

#         profile = UserProfile.objects.create(user=user, **validated_data) #orm
#         return user
    
# class UserSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = User
#         fields = '__all__'
  

from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from .models import UserProfile

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password']
        )
        UserProfile.objects.create(user=user)
        return user

    def to_representation(self, instance):
        """Return user info with tokens after registration"""
        data = super().to_representation(instance)
        refresh = RefreshToken.for_user(instance)
        data['refresh'] = str(refresh)
        data['access'] = str(refresh.access_token)
        return data

class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        user = authenticate(username=attrs['username'], password=attrs['password'])
        if not user:
            raise serializers.ValidationError("Invalid username or password")

        refresh = RefreshToken.for_user(user)
        return {
            'username': user.username,
            'email': user.email,
            'refresh': str(refresh),
            'access': str(refresh.access_token)
        }

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']
