from flask import Flask, request, jsonify, send_from_directory
from google import genai
import os

app = Flask(__name__)

client = genai.Client(api_key="AIzaSyCXLycRzNTTLlB2pKxqHgfVg-QbCk0pauQ")

# Serve index.html
@app.route('/')
def home():
    return send_from_directory(os.path.dirname(__file__), 'index.html')

# API endpoint for AI
@app.route('/ask', methods=['POST'])
def ask():
    user_input = request.json.get('prompt')
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_input
    )
    return jsonify({'response': response.text})

if __name__ == "__main__":
    app.run(debug=True)

