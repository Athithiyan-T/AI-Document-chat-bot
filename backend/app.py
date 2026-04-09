from flask import Flask, request
import os
from flask_cors import CORS
from routes.ask import ask_bp

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})
app.register_blueprint(ask_bp)

@app.route("/")
def home():
    return {"message": "Backend running"}    

@app.route("/upload", methods=["POST"])
def upload():
    file = request.files["file"]
    file.save(file.filename)

    return {"message": "File uploaded"}

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)

