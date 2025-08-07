from crewai import Crew, Process
from .config_loader import load_agents, load_tasks
import os
from dotenv import load_dotenv

# Load .env file
load_dotenv()

# Load agents and tasks
agents = load_agents()
tasks = load_tasks()

# Assign agents to tasks
tasks["search_news_task"].agent = agents["news_researcher"]
tasks["summarize_news_task"].agent = agents["summarizer"]
tasks["format_output_task"].agent = agents["formatter"]

# Create the crew instance
crew = Crew(
    agents=[agents["news_researcher"], agents["summarizer"], agents["formatter"]],
    tasks=[tasks["search_news_task"], tasks["summarize_news_task"], tasks["format_output_task"]],
    process=Process.sequential,
    verbose=True
)

# This is what FastAPI imports
def run_crew(topic: str):
    return crew.kickoff(inputs={"topic": topic})
