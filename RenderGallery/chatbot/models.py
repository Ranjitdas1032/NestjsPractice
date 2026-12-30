from django.db import models
from django.conf import settings
# Create your models here.


class Message(models.Model):
    class Role(models.TextChoices):
        USER = "user","User"
        ASSISTENT = "assistent","Assistent"

    user = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE)
    role = models.CharField(max_length=100,choices=Role.choices)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)