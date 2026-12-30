#!/usr/bin/env python3
"""Maintainer tool (not part of the skill): check every URL in the UK broker list.

Usage: python3 tools/check_links.py [path/to/uk-brokers.csv]

Prints one line per row: OK, REDIRECT, BLOCKED (403/429, often means the site
refuses automated requests, so open it by hand) or FAIL. Also flags rows whose
last_checked date is more than 180 days old. Uses only the standard library.
"""
import csv, sys, datetime, urllib.request, urllib.error

path = sys.argv[1] if len(sys.argv) > 1 else "uk-data-broker-opt-out/data/uk-brokers.csv"
today = datetime.date.today()
bad = 0
for r in csv.DictReader(open(path, newline="", encoding="utf-8")):
    url, name = r["url"].strip(), r["name"]
    notes = []
    try:
        age = (today - datetime.date.fromisoformat(r["last_checked"])).days
        if age > 180:
            notes.append(f"STALE ({age} days since last_checked)")
    except ValueError:
        notes.append("BAD last_checked date")
    if not url:
        print(f"NOURL    {name} {' '.join(notes)}"); bad += 1; continue
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (link check)"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            final = resp.geturl()
            state = "OK      " if final.rstrip("/") == url.rstrip("/") else "REDIRECT"
            if state != "OK      ":
                notes.append(f"-> {final}")
            print(f"{state} {name} {' '.join(notes)}")
    except urllib.error.HTTPError as e:
        state = "BLOCKED " if e.code in (403, 429) else "FAIL    "
        print(f"{state} {name} HTTP {e.code} {' '.join(notes)}"); bad += 1
    except Exception as e:
        print(f"FAIL     {name} {type(e).__name__} {' '.join(notes)}"); bad += 1
print(f"\n{bad} row(s) need a look")
