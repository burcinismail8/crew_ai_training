import yaml
from pathlib import Path
from langchain_ollama import OllamaLLM
from crewai_tools import SerperDevTool
from crewai import Agent, Crew, Process, Task, LLM


ollama = LLM(
    model="ollama/llama3.2:1b",
    base_url="http://localhost:11434"
    )

def load_yaml(file_path):
    with open(file_path, "r") as f:
        return yaml.safe_load(f)
    
def load_agents():
    path = Path(__file__).parent / "config" / "agents.yaml"
    config = load_yaml(path)
    agents = {}
    search_tool = SerperDevTool(search_type="news")

    for name, data in config.items():
        tools = [search_tool] if name == "news_researcher" else []
        agents[name] = Agent(
            role=data["role"],
            goal=data["goal"],
            backstory=data["backstory"],
            verbose=True,
            llm=ollama,
            tools=tools
        )
    return agents

def load_tasks():
    path = Path(__file__).parent / "config" / "tasks.yaml"
    config = load_yaml(path)
    tasks = {}
    for name, data in config.items():
        tasks[name] = Task(
            description=data["description"],
            expected_output=data["expected_output"]
        )
    return tasks