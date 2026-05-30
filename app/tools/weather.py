import random

def get_weather(arguments):
    weather_conditions = ["晴天", "阴天", "雨天", "雪天"]
    return f"{arguments['location']}的天气是{random.choice(weather_conditions)}"