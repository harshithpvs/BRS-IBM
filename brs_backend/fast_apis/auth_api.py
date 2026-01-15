import os
import requests
from fastapi import FastAPI, HTTPException, APIRouter
from pydantic import BaseModel


# Configuration
W3API_BASE_URL = "https://w3-unified-profile-api.ibm.com/v3" 
W3_BEARER_TOKEN = os.getenv("W3_BEARER_TOKEN")

if not W3_BEARER_TOKEN:
    raise RuntimeError("W3_BEARER_TOKEN environment variable not set")

# -------------------------------
# FastAPI App
# -------------------------------

# app  = FastAPI(title="Cafeteria Authentication API")

router = APIRouter()

# -------------------------------
# Request / Response Models
# -------------------------------

class LoginRequest(BaseModel):
    w3_email: str

class LoginResponse(BaseModel):
    authenticated: bool
    access_token: str
    userId: str

# -------------------------------
# W3 API Client
# -------------------------------

def get_emp_profile(w3_email: str) -> dict | None:
    headers = {
        "Authorization": f"Bearer {W3_BEARER_TOKEN}",
        "Accept": "application/json"
    }

    response = requests.get(
        f"{W3API_BASE_URL}/profiles/{w3_email}/profile", 
        headers=headers,
        timeout=5
    )

    if response.status_code == 404:
        return None

    if response.status_code != 200:
        raise HTTPException(
            status_code=502,
            detail="W3 identity service unavailable"
        )

    return response.json()

# -------------------------------
# Login Endpoint
# -------------------------------

@router.post("/auth/login", response_model=LoginResponse)
def login(request: LoginRequest):
    profile = get_emp_profile(request.w3_email)
    userId = profile['userId']
    print(userId, profile['active'])
    print(profile)
    if userId is None:
        raise HTTPException(status_code=401, detail="Invalid W3 ID")

    if profile['active']!= True:
        raise HTTPException(status_code=403, detail="Inactive employee")

    # Temporary routerlication token (replace with JWT later)
    app_token = f"token-{userId}"

    return {
        "userId": userId,
        "authenticated": True,
        "access_token": app_token
    }