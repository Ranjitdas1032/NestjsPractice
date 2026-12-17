from rest_framework import serializers
from .models import Render

class RenderSerializers(serializers.ModelSerializer):
    class Meta:
        model = Render
        fields = "__all__"
        read_only_feilds = ["tag","summary","upload_time","update_time"]