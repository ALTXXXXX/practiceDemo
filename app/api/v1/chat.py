from fastapi import APIRouter
from app.services.llm_service import ask_llm
from app.services.agent_service import run_agent
router = APIRouter()


@router.post("/chat")
def chat(prompt: str):
    return ask_llm(prompt)

@router.post("/chat_agent")
def chat_agent(prompt: str):
    return run_agent(prompt)