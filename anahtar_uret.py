#!/usr/bin/env python3
"""Syntaxa geri bildirim anahtarlarını üretir -> keys.js
Kullanım:  python anahtar_uret.py          (şifreyi sorar)
Gereken:   pip install cryptography
UYARI: Şifreyi unutursan eski mesajlar okunamaz. Yeni anahtar üretirsen eski mesajlar da okunamaz."""
import base64, getpass, json, os, sys, hashlib
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ITER = 600_000
b64 = lambda b: base64.b64encode(b).decode()
b64u = lambda n: base64.urlsafe_b64encode(n.to_bytes((n.bit_length() + 7) // 8, "big")).decode().rstrip("=")

pw = os.environ.get("SYNTAXA_PW") or getpass.getpass("Yönetici şifresi: ")
if len(pw) < 8:
    sys.exit("Şifre en az 8 karakter olmalı (rakam+harf karışık, 12+ önerilir).")
key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
nums = key.public_key().public_numbers()
pub = {"kty": "RSA", "alg": "RSA-OAEP-256", "ext": True, "key_ops": ["encrypt"], "n": b64u(nums.n), "e": b64u(nums.e)}
der = key.private_bytes(serialization.Encoding.DER, serialization.PrivateFormat.PKCS8, serialization.NoEncryption())
salt, iv = os.urandom(16), os.urandom(12)
aes = hashlib.pbkdf2_hmac("sha256", pw.encode("utf-8"), salt, ITER, 32)
ct = AESGCM(aes).encrypt(iv, der, None)
out = {"pub": pub, "priv": {"salt": b64(salt), "iv": b64(iv), "ct": b64(ct), "iter": ITER}}
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "keys.js"), "w").write(
    "/* otomatik üretildi: anahtar_uret.py — açık anahtar herkese açıktır, özel anahtar şifreyle kilitlidir */\nwindow.SYNTAXA_KEYS = " + json.dumps(out, indent=1) + ";\n")
print("keys.js yazıldı.")
