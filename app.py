from __future__ import annotations

import os
from flask import Flask, jsonify, send_from_directory


app = Flask(
    __name__,
    static_folder="frontend",
    static_url_path=""
)


@app.get("/api/greeting")
def greeting():
    """Return a JSON greeting payload for the React frontend."""
    return jsonify(message="Hello from Flask!"), 200


@app.get("/")
def index():
    """Serve the React application entry point."""
    return send_from_directory(app.static_folder, "index.html")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 2345))
    app.run(host="0.0.0.0", port=port)
