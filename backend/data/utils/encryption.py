import json

from cryptography.fernet import Fernet
from django.conf import settings


fernet = Fernet(settings.DATA_SOURCE_ENCRYPTION_KEY.encode())


def encrypt_config(config):
    json_data = json.dumps(config).encode("utf-8")
    encrypted_data = fernet.encrypt(json_data)
    return encrypted_data.decode("utf-8")


def decrypt_config(encrypted_data):
    decrypted_data = fernet.decrypt(encrypted_data.encode("utf-8"))
    return json.loads(decrypted_data.decode("utf-8"))