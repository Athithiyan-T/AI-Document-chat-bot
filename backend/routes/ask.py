from flask import Blueprint, request
from services.pdf_service import stored_chunks
from services.retrieval import simple_search
from services.llm_service import model

ask_bp = Blueprint("ask", __name__)

@ask_bp.route("/ask", methods=["POST"])
def ask():
    question = request.json["question"]

    relevant = simple_search(stored_chunks, question)
    context = " ".join(relevant)

    prompt = f"""
    Use the context below to answer.

    If context is weak, try your best but mention uncertainty.

    Context:
    {context}

    Question:
    {question}
"""

    response = model.generate_content(prompt)

    return {"answer": response.text}