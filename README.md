# Flask + React Hello World

This repository provides a minimal "Hello, world!" application that combines a Flask API with a React frontend, all running from a single Python process on port **2345** by default.

## Getting started

1. **Install dependencies**
   ```bash
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

2. **Run the development server**
   ```bash
   flask --app app run --host 0.0.0.0 --port 2345
   ```

   Alternatively, run `python app.py` which uses the same host and port configuration.

3. **Open the app**
   Navigate to [http://localhost:2345](http://localhost:2345) to see the React UI fetch a greeting from the Flask API.

## Project structure

```
app.py             # Flask application serving the API and React assets
frontend/          # Static assets served by Flask
  index.html       # React entry point, loaded by the root route
  js/app.js        # React application logic
requirements.txt   # Python dependencies
```

## Customisation

- Update `frontend/js/app.js` to change the React UI.
- Modify the `/api/greeting` route in `app.py` to return different data.
- Set the `PORT` environment variable before launching the server to use a non-default port.
