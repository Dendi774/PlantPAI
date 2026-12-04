"""
PlantPAL expert system (inference engine).

no web code, no knowledge about plants, this is only the reasoning part of the expert system.
The plant knowledge lives in knowledge_base.json.

rule-based expert system:

    KNOWLEDGE BASE   (knowledge_base.json)  what experts know, written as rules
  + FACTS            (user's answers)       what we know about THIS plant
  + INFERENCE ENGINE (this file)            compares facts to rules, ranks matches
  = DIAGNOSIS

Run this file directly to check the engine against the test cases:

    python engine.py
"""

import json
from pathlib import Path

# LOAD THE KNOWLEDGE BASE
KB_PATH = Path(__file__).with_name("knowledge_base.json")

with open(KB_PATH, encoding="utf-8") as f:
    KB = json.load(f)

RULES = KB["rules"]            # list of rules (the expert knowledge)
VEGETABLES = KB["vegetables"]  # info about each supported plant
SYMPTOMS = KB["symptoms"]      # symptom key -> label shown to the user
TEST_CASES = KB["test_cases"]  # example situations with the expected answer


# SETTINGS (the "tuning knobs" of the engine)
MIN_MATCH_SCORE = 0.4        # causes scoring below 40% are thrown away
MAX_RESULTS = 3              # show at most this many possible causes
MAX_SYMPTOM_POINTS = 2       # matching 2 symptoms already earns the full symptom score
UNANSWERED_CARE_WEIGHT = 0.5 # a skipped care question counts as half a point possible


# SMALL HELPER FUNCTIONS
def is_sprout(veg):
    """Sprouts (like mung bean sprouts in a jar) use their own set of rules."""
    return bool(veg) and VEGETABLES[veg].get("kind") == "sprout"


def is_common_for(rule, veg):
    """1 if this problem is known to be common in this plant, else 0."""
    return 1 if veg in rule.get("common", []) else 0


def tips_for(rule, veg):
    """The rule's advice, plus the plant's best temperature for heat/cold problems."""
    tips = list(rule["tips"])
    plant = VEGETABLES[veg]
    if rule.get("tempNote") and plant.get("temp"):
        tips.append(f"Your {plant['name'].lower()} grows best at {plant['temp']}.")
    return tips


def urgency_level(care):
    """
    How urgent is the problem? Uses the 'doctor' questions:
    how much of the plant is hit, how bad it is, and for how long.
    Returns "low", "medium" or "high".
    """
    points = (
        {"low": 0, "mid": 1, "high": 2}.get(care.get("spread"), 0)
        + {"mild": 0, "moderate": 1, "severe": 2}.get(care.get("severity"), 0)
        + (1 if care.get("noticed") == "long" else 0)
    )
    if care.get("age") == "seedling" and points >= 2:  # seedlings are fragile
        points += 1
    if points >= 4:
        return "high"
    if points >= 2:
        return "medium"
    return "low"


# THE CORE: SCORING ONE RULE
def score_rule(rule, symptoms, care):
    """
    Compare ONE rule against the user's answers and give it a score from 0 to 1.

        score = points earned / points possible     (capped at 1)

    - Symptom points: 1 point for each symptom of the rule that the user picked,
      up to MAX_SYMPTOM_POINTS. (A rule with a 'required' symptom is worth 1.)
    - Care points: 1 point for each care answer that matches the rule's conditions.
      A question the user skipped only counts as half a point possible, so
      skipping hurts less than answering something that does not fit.

    `symptoms` is a set of symptom keys, e.g. {"yellow", "wilt"}
    `care` is a dict of answers, e.g. {"water": "high", "soil": "soggy"}
    """
    # Which of the rule's symptoms did the user actually pick?
    matched_symptoms = [s for s in rule["symptoms"] if s in symptoms]

    # Which of the rule's care conditions do the user's answers satisfy?
    care_keys = list(rule["factors"].keys())
    matched_care = [k for k in care_keys if care.get(k) == rule["factors"][k]]
    answered_care = [k for k in care_keys if care.get(k)]

    symptom_points = 1 if rule.get("required") else min(len(rule["symptoms"]), MAX_SYMPTOM_POINTS)

    points_possible = (
        symptom_points
        + len(answered_care)
        + (len(care_keys) - len(answered_care)) * UNANSWERED_CARE_WEIGHT
    )
    points_earned = min(len(matched_symptoms), symptom_points) + len(matched_care)

    return {
        "rule": rule,
        "matchedSymptoms": matched_symptoms,
        "matchedCare": matched_care,
        "score": min(1, points_earned / points_possible),
    }


# FILTERING: CAN THIS RULE APPLY AT ALL?
def is_rule_eligible(match, veg, symptoms):
    """
    Some rules must be thrown out no matter what their score is:
    wrong kind of plant, no matching symptom, missing required symptom,
    or a score that is too low.
    """
    rule = match["rule"]
    return (
        bool(rule.get("sprout")) == is_sprout(veg)          # sprouts only get sprout rules
        and len(match["matchedSymptoms"]) > 0               # at least one symptom matches
        and (not rule.get("required") or rule["required"] in symptoms)
        and match["score"] >= MIN_MATCH_SCORE               # strong enough match
        and (not rule.get("onlyFor") or veg in rule["onlyFor"])
        and not (rule.get("excludeFor") and veg in rule["excludeFor"])
    )


# THE WHOLE DIAGNOSIS
def diagnose(veg, symptoms, care):
    """
    Steps:
      1. Score every rule against the user's answers.
      2. Throw out rules that can't apply (see is_rule_eligible).
      3. Sort: highest score first. Ties are broken by (a) more matching
         symptoms, then (b) problems that are common in this plant.
      4. Keep the best MAX_RESULTS.
    """
    scored = [score_rule(rule, symptoms, care) for rule in RULES]
    eligible = [m for m in scored if is_rule_eligible(m, veg, symptoms)]
    eligible.sort(
        key=lambda m: (
            -m["score"],
            -len(m["matchedSymptoms"]),
            -is_common_for(m["rule"], veg),
        )
    )
    return eligible[:MAX_RESULTS]


def diagnose_for_web(veg, symptom_list, care):
    """
    Same as diagnose(), but returns plain data (dicts and lists) that can be
    sent to the web page as JSON. This is what app.py calls.
    """
    matches = diagnose(veg, set(symptom_list), care)
    return {
        "urgency": urgency_level(care),
        "matches": [
            {
                "rule": {
                    "name": m["rule"]["name"],
                    "factors": m["rule"]["factors"],
                    "natural": bool(m["rule"].get("natural")),
                },
                "matchedSymptoms": m["matchedSymptoms"],
                "matchedCare": m["matchedCare"],
                "score": m["score"],
                "tips": tips_for(m["rule"], veg),
                "common": bool(is_common_for(m["rule"], veg)),
            }
            for m in matches
        ],
    }


# SELF-TEST

def run_accuracy_tests():
    """Run every test case in the knowledge base and report pass / fail."""
    outcomes = []
    for test in TEST_CASES:
        results = [
            m["rule"]["name"]
            for m in diagnose(test["veg"], set(test["symptoms"]), test.get("care", {}))
        ]
        if test.get("expected"):
            top_passed = bool(results) and results[0] == test["expected"]
            in_top_three = test["expected"] in results
        elif test.get("notExpected"):
            top_passed = test["notExpected"] not in results
            in_top_three = top_passed
        else:  # out of scope: the system should return nothing
            top_passed = len(results) == 0
            in_top_three = top_passed
        outcomes.append(
            {"test": test, "results": results, "topPassed": top_passed, "inTopThree": in_top_three}
        )
    return outcomes


if __name__ == "__main__":
    outcomes = run_accuracy_tests()
    passed = sum(o["topPassed"] for o in outcomes)
    print(f"{passed} of {len(outcomes)} test cases passed\n")
    for o in outcomes:
        if not o["topPassed"]:
            t = o["test"]
            print(f"FAILED: {t['veg']} {t['symptoms']} {t.get('care', {})}")
            print(f"   expected: {t.get('expected') or t.get('notExpected') or '(no match)'}")
            print(f"   got:      {o['results']}\n")
