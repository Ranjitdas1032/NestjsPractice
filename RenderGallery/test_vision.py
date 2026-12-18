# test_vision.py — run:  py test_vision.py path\to\any_render.jpg
import os, sys, base64
from pathlib import Path
from io import BytesIO
from dotenv import load_dotenv

# Probe 1: load the project environment and check for the key.
load_dotenv(Path(__file__).resolve().parent / ".env")
key = os.environ.get("LLM_API_KEY")
if not key:
    print("1. KEY: MISSING — set LLM_API_KEY in the project .env or this process environment")
    sys.exit(1)
print("1. KEY: present")

# Probe 2: shrink + encode (your Blocks 3-4)
from PIL import Image
img = Image.open(sys.argv[1]).convert("RGB")
img.thumbnail((1024, 1024))
buf = BytesIO()
img.save(buf, format="JPEG", quality=85)
b64 = base64.b64encode(buf.getvalue()).decode()
print(f"2. IMAGE: shrunk to {img.size}, encoded to {len(b64)} chars")

# Probe 3: the actual vision call — NO try/except: a rig should crash loudly
from openai import OpenAI
client = OpenAI(api_key=key, base_url="https://api.groq.com/openai/v1")
completion = client.chat.completions.create(
    model="qwen/qwen3.8-27b",
    max_tokens=200,
    messages=[{"role": "user", "content": [
        {"type": "text", "text": "Return ONLY a JSON array of 4-8 lowercase tags describing this image."},
        {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{b64}"}},
    ]}],
)
print("3. RAW REPLY:", completion.choices[0].message.content.strip())