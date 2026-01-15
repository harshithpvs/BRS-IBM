
# backend/app.py
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
# from brs_backend.fast_apis.admin.admin_api1 import router as admin_router
# from brs_backend.fast_apis.manager.manager_api import router as manager_router
# from brs_backend.fast_apis.employee.employee_api import router as employee_router

from fast_apis.admin.admin_api1 import router as admin_router


app = FastAPI()

# In dev, React usually runs on http://localhost:3000 (CRA) or http://localhost:5173 (Vite)
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,           # or ["*"] for quick testing (not for prod)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(admin_router)
# app.include_router(manager_router)
# app.include_router(employee_router)


@app.get("/", tags=['Root'])
def fetch_home():
    return {"Home": True}

