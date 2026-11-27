from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="VertexLearn AI Service", version="1.0.0")

class TutorRequest(BaseModel):
    question: str
    course_id: int | None = None
    difficulty: str = "beginner"

@app.get("/health")
def health():
    return {"status": "ok", "service": "vertexlearn-ai-service"}

@app.post("/api/tutor/chat")
def tutor_chat(payload: TutorRequest):
    # Initial safe baseline: clearly labels that course-grounded RAG is added in the AI milestone.
    return {
        "answer": "The AI Tutor service is running. Course-grounded answers will be enabled after course materials are ingested into the knowledge base.",
        "sources": [],
        "mode": "foundation"
    }
