import json
from app.services.llm_service import get_response
from app.tools.weather import get_weather

tools = [
    {
        "type": "function",
        "function": {
            "name": "get_current_weather",
            "description": "查询天气",
            "parameters": {
                "type": "object",
                "properties": {
                    "location": {"type": "string"}
                },
                "required": ["location"],
            },
        },
    }
]

def run_agent(user_question: str):

    messages = [{"role": "user", "content": user_question}]

    response = get_response(messages, tools)
    ai_output = response.choices[0].message

    if ai_output.content is None:
        ai_output.content = ""

    messages.append(ai_output)

    # 没有 tool call
    if ai_output.tool_calls is None:
        return {"result": ai_output.content}

    # tool loop
    while ai_output.tool_calls is not None:

        tool_call = ai_output.tool_calls[0]
        func_name = tool_call.function.name
        args = json.loads(tool_call.function.arguments)

        # 工具调用
        if func_name == "get_current_weather":
            tool_result = get_weather(args)

        tool_message = {
            "role": "tool",
            "tool_call_id": tool_call.id,
            "content": tool_result,
        }

        messages.append(tool_message)

        # 再次调用模型
        response = get_response(messages, tools)
        ai_output = response.choices[0].message

        if ai_output.content is None:
            ai_output.content = ""

        messages.append(ai_output)

    return {"result": ai_output.content}