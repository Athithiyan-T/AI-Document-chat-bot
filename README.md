# 🚀 Turn PDFs into Interactive AI Chat using Gemini

An AI-powered full-stack application that allows users to upload PDF documents and interact with them using natural language queries. Built using modern web technologies and integrated with the Gemini API for intelligent, context-aware responses.

---

## ✨ Features

- 📄 Upload and process PDF documents  
- 💬 Ask questions directly from document content  
- 🤖 AI-generated answers using Gemini API  
- ⚡ Fast and responsive chat interface  
- 🔍 Context-based retrieval for relevant answers  

---

## 🧠 How It Works

1. Upload a PDF document  
2. Extract text from the file  
3. Split text into smaller chunks  
4. Retrieve relevant content based on user query  
5. Send context + question to Gemini API  
6. Display AI-generated response  

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite  
- **Backend:** Python, Flask  
- **AI Integration:** Gemini API  
- **Other Tools:** Axios, PyPDF2

---

## ⚠️ Limitations

- Basic keyword-based retrieval (no vector search yet)  
- Accuracy depends on question phrasing  
- Large PDFs may slow down processing  

---

## 🚀 Future Improvements

- 🔥 Add FAISS (vector database) for semantic search  
- 🔐 User authentication system  
- 💾 Chat history storage  
- 📚 Multi-document support  
- ⚡ Streaming responses (real-time typing effect)  

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository and submit a pull request.

---

## 📌 Author

*ATHITHIYAN T*

- GitHub: https://github.com/Athithiyan-T/AI-Document-chat-bot

---

## 📁 Project Structure

    ai-doc-chat/
    │
    ├── frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   │   ├── ChatBox.jsx
    │   │   │   ├── FileUpload.jsx
    │   │   │   └── Loader.jsx
    │   │   ├── pages/
    │   │   │   └── Home.jsx
    │   │   ├── services/
    │   │   │   └── api.js
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │   └── package.json
    │
    ├── backend/
    │   ├── routes/
    │   │   ├── upload.py
    │   │   └── ask.py
    │   ├── services/
    │   │   ├── pdf_service.py
    │   │   ├── llm_service.py
    │   │   └── retrieval.py
    │   ├── utils/
    │   │   └── chunking.py
    │   ├── app.py
    │   └── requirements.txt
    │
    ├── README.md
    └── .gitignore

