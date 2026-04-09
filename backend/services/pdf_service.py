from PyPDF2 import PdfReader
from utils.chunking import split_text

stored_chunks = []

def process_pdf(path):
    global stored_chunks

    reader = PdfReader(path)
    text = ""

    for page in reader.pages:
        content = page.extract_text()
        if content:
            text += content

    stored_chunks = split_text(text)