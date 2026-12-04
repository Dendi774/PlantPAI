# PlantPAL

## Code Base layout

```
plantpal_py/
├── app.py                 Web server (Flask). Serves the page + the /api/diagnose endpoint
├── engine.py              The expert system's inference engine (the "AI")
├── knowledge_base.json    The rules: what the system knows about plant problems
├── requirements.txt       Python packages needed (just Flask)
└── static/                The web app: main.html, styles.css, script.js, auth-bg.jpg
```

## How to run (Windows / macOS / Linux)

1. Install Python 3.10 or newer from https://www.python.org (on Windows, tick "Add Python to PATH").
2. Open a terminal inside this folder.
3. (Recommended) create a virtual environment:
   - Windows:   `python -m venv venv`  then  `venv\Scripts\activate`
   - macOS/Linux: `python3 -m venv venv`  then  `source venv/bin/activate`
4. Install Flask:  `pip install -r requirements.txt`
5. Start the app:  `python app.py`
6. Open http://127.0.0.1:5000 in your browser.

Stop the server with Ctrl + C.
Do NOT open main.html by double-clicking it. The page needs the Python server to get diagnoses.

## Check the engine without the website

    python engine.py

Runs all test cases from knowledge_base.json and prints any that fail.

## Where to change things

- Add or edit a plant problem  -> knowledge_base.json  ("rules")
- Add a test case              -> knowledge_base.json  ("test_cases")
- Change how scoring works     -> engine.py  (score_rule, is_rule_eligible, diagnose)
- Change questions / labels    -> static/script.js (SYMPTOMS, CARE_QUESTIONS, ...)
  Note: In case of adding a new symptom, add it both in knowledge_base.json ("symptoms") and static/script.js (SYMPTOMS).

## Browser integration

The browser sends diagnosis inputs to POST /api/diagnose and loads accuracy tests from GET /api/tests. Legacy JavaScript rules and inference functions are commented out; there is no browser-side fallback. Python also supplies urgency, treatment tips and common-plant flags.
