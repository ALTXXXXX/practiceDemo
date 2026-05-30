from ast import arguments

from openai import OpenAI
import os
import time
from openai.types.responses import tool
import requests
import json
import random
from dotenv import load_dotenv
load_dotenv()
client = OpenAI(
   api_key=os.getenv("DASHSCOPE_API_KEY"),
    # 以下是北京地域base_url，如果使用新加坡地域的模型，需要将base_url替换为：https://dashscope-intl.aliyuncs.com/compatible-mode/v1
    base_url="https://dashscope.aliyuncs.com/compatible-mode/v1",
)

USER_QUESTION = "北京天气"

tools = [
     {
        "type": "function",
        "function": {
            "name": "get_current_weather",
            "description": "当你想查询指定城市的天气时非常有用。",
            "parameters": {
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "城市或县区，比如北京市、杭州市、余杭区等。",
                    }
                },
                "required": ["location"],
            },
        },
    },
]

#封装工具
def get_weather(arguments):
    weather_conditions = ["晴天", "阴天", "雨天", "雪天"]
    random_weather = random.choice(weather_conditions)
    location = arguments["location"]
    return f"{location}的天气是{random_weather}"

#封装模型响应函数
def get_response(message):
    completion = client.chat.completions.create(
        model="qwen3.6-plus",
        extra_body={"enable_thinking": False},
        messages=messages,
        tools=tools,
    )
    return completion

#构建messages
messages = [{"role": "user", "content": USER_QUESTION}]

#调用模型
response = get_response(USER_QUESTION)
ai_output = response.choices[0].message
if ai_output.content is None:
    ai_output.content = ""
messages.append(ai_output)

if ai_output.tool_calls is None:
    print(f"无需调用查询工具，直接回复：{ai_output.content}")
else:
    # 工具循环调用
    while ai_output.tool_calls is not None:
        tool_call = ai_output.tool_calls[0]
        tool_call_id = tool_call.id
        func_name = tool_call.function.name
        arguments = json.loads(tool_call.function.arguments)
        #执行工具
        print(f"正在调用工具 [{func_name}]，参数：{arguments}")
        tool_result = get_weather(arguments)
        #构建工具返回信息
        tool_message ={
            "role": "tool",
            "tool_call_id": tool_call_id,
            "content": tool_result,
        }
        print(f"工具返回：{tool_message['content']}")
        messages.append(tool_message)
        #调用模型
        response = get_response(tool_message)
        ai_output = response.choices[0].message
        if ai_output.content is None:
            ai_output.content = ""
        messages.append(ai_output)
    print(f"最终回复：{ai_output.content}")