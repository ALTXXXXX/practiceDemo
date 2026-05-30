from openai import OpenAI
import os
from dotenv import load_dotenv
from app.core.config import settings


client = OpenAI(
    api_key=settings.DEEPSEEK_API_KEY,
    base_url=settings.DEEPSEEK_API_BASE,
)


def ask_llm(prompt: str):
    resp = client.chat.completions.create(
        model="deepseek-v4-pro",
        messages=[
            {"role": "user", "content": prompt}
        ],
    )

    return {
        "result": resp.choices[0].message.content
    }
def get_response(messages, tools,stream=False):
    return client.chat.completions.create(
        model="deepseek-v4-pro",
        extra_body={"enable_thinking": False},
        messages=messages,
        tools=tools,
        stream=stream,
    )