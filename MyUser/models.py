from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class UserProfile(models.Model):
    # User_Id = models.IntegerField(null= False, blank=False, max_length=100)
    name = models.CharField(null=False, blank=False, max_length=255)
    age = models.IntegerField(null=False, blank=False)
    profile_picture = models.ImageField()
    user = models.ForeignKey(User, on_delete=models.CASCADE)


    def __str__(self):
        return self.name
 
