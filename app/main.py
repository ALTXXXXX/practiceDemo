from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import user, chat

app = FastAPI(
    title="Practice API",
    version="1.0.0",
)

# CORS middleware — allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"msg": "Hello fastAPI"}

#注册路由
app.include_router(user.router,prefix= "/api/v1")
app.include_router(chat.router,prefix= "/api/v1")
