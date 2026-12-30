// Maintainer tool (not part of the skill): look up ICO registration references in bulk.
//
// How to use: open https://ico.org.uk/ESDWebPages/Search in a browser, open the developer
// console (or give this file to a browser tool), edit NAMES below, paste and run.
// It searches the public register for each name, opens each matching entry (up to MAX_PER_NAME)
// and returns name, reference, address and data protection officer email as JSON.
// It reads public pages only. Check each result by eye before copying it into uk-brokers.csv:
// a name search can match a different company with a similar name.
const NAMES = ["Yell Limited"];
const MAX_PER_NAME = 6;

const token = document.querySelector('input[name="__RequestVerificationToken"]').value;
const parse = html => new DOMParser().parseFromString(html, "text/html");
const text = el => (el ? el.innerText || el.textContent : "").replace(/\s+/g, " ").trim();

function readEntry(doc, url) {
  const main = text(doc.querySelector("main"));
  const grab = label => { const m = main.match(new RegExp(label + " (.*?) (?=Date registered|Registration expires|Payment tier|Data controller|Address|Other names|Data Protection Officer|Back to search|$)")); return m ? m[1] : ""; };
  const ref = (main.match(/Registration reference ([A-Z0-9]+)/) || [])[1] || (url.match(/Entry\/([A-Z0-9]+)/) || [])[1] || "";
  const email = (main.match(/[\w.+-]+@[\w-]+\.[\w.]+/) || [])[0] || "";
  return { name: text(doc.querySelector("main h1")) || text(doc.querySelector("title")).replace(/ \| ICO$/, ""), ref, address: grab("Address"), dpo_email: email, url };
}

async function lookup(name) {
  const body = new URLSearchParams({ fieldregistration: "", fieldname: name, fieldpostcode: "", __RequestVerificationToken: token });
  const res = await fetch("/ESDWebPages/DoSearch", { method: "POST", body, headers: { "Content-Type": "application/x-www-form-urlencoded" } });
  const doc = parse(await res.text());
  if (/\/Entry\//.test(res.url)) return [readEntry(doc, res.url)];
  const links = [...doc.querySelectorAll("main a[href*='DoSearch/']")].slice(0, MAX_PER_NAME);
  const out = [];
  for (const a of links) {
    const r = await fetch(a.getAttribute("href"));
    out.push(readEntry(parse(await r.text()), r.url));
  }
  return out;
}

const results = {};
for (const n of NAMES) {
  try { results[n] = await lookup(n); } catch (e) { results[n] = "error: " + e.message; }
}
JSON.stringify(results, null, 1);
