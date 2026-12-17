from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Render
from .serializers import RenderSerializers



class RenderViewSet(viewsets.ModelViewSet):
    serializer_class = RenderSerializers

    def get_queryset(self):
        qs = Render.objects.order_by("-update_time")
        p = self.request.query_params

        if p.get("client"):
            qs = qs.filter(client_icontains=p["client"])

        if p.get("resolution"):
            qs = qs.filter(resolution=p["resolution"])

        if p.get("category"):
            qs = qs.filter(category=p["category"])

        if p.get("made_by"):
            qs = qs.filter(made_by=p["made_by"])

        return qs

    def get_permissions(self):
        if self.action in ["list","retrieve"]:
            return [AllowAny()]
        return[IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(tags=["mock","exterior","daylight"])