from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Render
from .serializers import RenderSerializers
import base64
import json
from io import BytesIO
from PIL import Image
from django.conf import settings


TAG_PROMPT = '''You are a architectural visualization archivist. 
Look at this render and return only JSON object with exactly two keys:
"tags" : an array of 4 to 8 lowercase tags (scene type ,time of day, key features ,materials ,mood),
"summary" : 2-3 sentence describing the render for a client-facing gallary. 
Return ONLY the JSON array, no other text.'''


class RenderViewSet(viewsets.ModelViewSet):
    serializer_class = RenderSerializers

    def get_queryset(self):
        qs = Render.objects.order_by("-update_time")
        p = self.request.query_params

        if p.get("client"):
            qs = qs.filter(client__icontains=p["client"])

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
        render = serializer.save(tags=[])
        tags= ["untagged"],
        summary = "",
        

        try:
            img = Image.open(render.image.path).convert("RGB")
            img.thumbnail((1024,1024))
            buf = BytesIO()
            img.save(buf,format="JPEG",quality=85)
            b64 = base64.b64encode(buf.getvalue()).decode()

            from openai import OpenAI

            client = OpenAI(api_key=settings.LLM_API_KEY, base_url="https://api.groq.com/openai/v1")
            completion = client.chat.completions.create(
                model="qwen/qwen3.8-27b",
                max_tokens=800,
                messages=[{
                    "role":"user","content": [
                        {"type":"text", "text":TAG_PROMPT},
                        {"type":"image_url","image_url":{"url" : f"data:image/jpeg;base64,{b64}"}},
                    ]
                }],
            )

            text = completion.choices[0].message.content.strip()
            if text.startswith("```"):
                text= text.strip("`").removeprefix("json").strip()

            parsed = json.loads(text)

            if isinstance(parsed,dict):
                t = parsed.get("tags")
                if isinstance(t,list) and all(isinstance(x,str) for x in t):
                    tags = [x.lower().strip() for x in t][:10]
                if isinstance(parsed.get("summary"),str):
                    summary = parsed["summary"].strip()
         

        except Exception as e:
            print("Vision tagged failed !", type(e).__name__,e)

        render.summary = summary   
        render.tags = tags
        render.save()


            