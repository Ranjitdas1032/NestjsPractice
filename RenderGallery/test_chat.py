from django.test import TestCase
import httpx2

BASE = "http://127.0.0.1:8000"
# Create your tests here.

token = httpx2.post(f"{BASE}/api/token/", json={"username":"ranjit","password" : "test1234"}).json()["access"]

with httpx2.stream("POST",f"{BASE}/api/chat/stream/",json={"message":"Hello"},headers={"Authorization" : f"Bearer {token}"}, timeout=60) as r:
    print("status",r.status_code)
    for piece in r.iter_text():
        print(piece,end="",flush=True)

print("\n--- history ---")
history = httpx2.get(f"{BASE}/api/chat/messages/", headers={"Authorization": f"Bearer {token}"})
print("status", history.status_code)
for m in history.json():
    print(m["role"], ":", m["content"])