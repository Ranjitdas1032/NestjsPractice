from django.shortcuts import render
import time
from django.http import StreamingHttpResponse
from rest_framework.decorators import api_view,permission_classes
from rest_framework.response import Response
from .models import Message
from rest_framework.permissions import IsAuthenticated
# Create your views here.


def fake_apply(user,text):
    full = ""
    for word in f"you said this {text} . This is a fake reply one word at a time.".split():
        full += word
        yield word + " "
        time.sleep(0.2)

    Message.objects.create(user=user,role="assistent",content=full)


@api_view(["POST"])
@permission_classes([IsAuthenticated])

def stream(request):
    text = (request.data.get("message") or "").strip()
    if not text:
        return Response({"error" : "Message is empty !"},status = 400)

    Message.objects.create(user=request.user,role="user",content=text)
    return StreamingHttpResponse(fake_apply(request.user,text),content_type="text/plain; charset=utf-8")

@api_view(["GET"])
@permission_classes([IsAuthenticated])

def messages(request):
    rows = Message.objects.filter(user=request.user).order_by("-id")
    return Response(list(rows.values("id","role","content")))