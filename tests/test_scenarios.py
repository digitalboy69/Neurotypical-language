import json, sys
d = json.load(open("data/scenarios.json", encoding="utf-8"))
errs, ids = [], set()
for s in d:
    sid = s.get("id", "?")
    for k in ("id", "category", "situation", "unwritten_rule", "other_side"):
        if not s.get(k): errs.append(sid + ": missing " + k)
    if sid in ids: errs.append(sid + ": duplicate id")
    ids.add(sid)
    ch = s.get("choices", [])
    if not 2 <= len(ch) <= 4: errs.append(sid + ": needs 2-4 choices")
    for c in ch:
        for k in ("text", "outcome", "decode"):
            if not c.get(k): errs.append(sid + ": choice missing " + k)
print("scenarios:", len(d), "errors:", len(errs))
for e in errs: print(" -", e)
sys.exit(1 if errs else 0)
