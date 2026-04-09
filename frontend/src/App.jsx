import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  // Upload PDF
  const uploadFile = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    await axios.post(`${import.meta.env.VITE_API_URL}/upload`, formData);
    alert("File uploaded and processed");
  };

  // Ask question
  const askQuestion = async () => {
    if (!question) {
      alert("Enter a question");
      return;
    }

    setLoading(true);

    const res = await axios.post(`${import.meta.env.VITE_API_URL}/ask`, {
      question: question,
    });

    setAnswer(res.data.answer);
    setLoading(false);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>AI Document Chat</h1>
      </header>

      <main className="main">
        {/* Upload Section */}
        <section className="upload-section">
          <h2>Upload Document</h2>
          <div className="upload-controls">
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="file-input"
            />
            <button onClick={uploadFile} className="btn btn-primary">Upload PDF</button>
          </div>
        </section>

        <hr className="divider" />

        {/* Question Section */}
        <section className="question-section">
          <h2>Ask a Question</h2>
          <div className="question-controls">
            <input
              type="text"
              placeholder="Ask a question about the document..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="question-input"
            />
            <button onClick={askQuestion} className="btn btn-primary">Ask</button>
          </div>
        </section>

        {/* Answer Section */}
        <section className="answer-section">
          <h2>Answer</h2>
          <div className="answer-display">
            {loading ? <p className="loading">Thinking...</p> : <p className="answer-text">{answer}</p>}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;