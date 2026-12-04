"""
web server.

two jobs:
  1. Serves the web page (the files in the static/ folder).
  2. Offers a small API the page calls to get a diagnosis from the Python engine.

Run it with:   python app.py      then open  http://127.0.0.1:5000
"""

from flask import Flask, jsonify, request, send_from_directory

import engine

# static_url_path="" means static/styles.css is served at /styles.css,
# so the links inside main.html keep working unchanged.
app = Flask(__name__, static_folder="static", static_url_path="")


# when we open the localhost link this will return the html file
@app.get("/")
def home():
    return send_from_directory(app.static_folder, "main.html")


@app.post("/api/diagnose")
def api_diagnose():
    """
    The page sends JSON like:
        {"veg": "tomato", "symptoms": ["yellow", "wilt"],
         "care": {"water": "high", "soil": "soggy"}}
    and gets back the ranked possible causes.
    """
    data = request.get_json(silent=True) or {}
    veg = data.get("veg")
    symptoms = data.get("symptoms")
    care = data.get("care", {})

    # Never trust input from the browser: check it before using it.
    if veg not in engine.VEGETABLES:
        return jsonify(error="Unknown plant."), 400
    if not isinstance(symptoms, list) or not all(s in engine.SYMPTOMS for s in symptoms):
        return jsonify(error="Symptoms must be a list of known symptom keys."), 400
    if not isinstance(care, dict) or not all(isinstance(v, str) for v in care.values()):
        return jsonify(error="Care answers must be a dictionary of text values."), 400

    return jsonify(engine.diagnose_for_web(veg, symptoms, care))


@app.get("/api/tests")
def api_tests():
    """Runs the built-in test cases (used by the 'Accuracy test' screen)."""
    return jsonify(engine.run_accuracy_tests())


if __name__ == "__main__":
    app.run(debug=True)
