from django.db import models

# Create your models here.
class Render(models.Model):
    class Resolution(models.TextChoices):
        FOUR_K = '4K','4K'
        EIGHT_K = '8K','8K'
        SIXTEEN_K = '16K','16K'

    class Category(models.TextChoices):
        Exterior = 'exterior','exterior'
        Interior = 'interior','interior'

    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to="renders/%Y/%m/%d")
    resolution = models.CharField(max_length=4,choices=Resolution.choices,default=Resolution.FOUR_K)
    category = models.CharField(max_length=10,choices=Category.choices)
    client = models.CharField(max_length=100)
    made_by = models.CharField(max_length=100)
    approved_by = models.CharField(max_length=100,null=True,blank=True)
    tags = models.JSONField(default=list,blank=True)
    summary = models.TextField(blank=True, default="")   
    upload_time = models.DateTimeField(auto_now_add=True)
    update_time = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
