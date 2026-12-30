# Contributing

**Broker missing, moved or closed?** Report it to [cvs0/data-brokers-list](https://github.com/cvs0/data-brokers-list). This skill reads that list live, so fixes there reach everyone.

**Adding to the UK list (`uk-data-broker-opt-out/data/uk-brokers.csv`).** Pull requests are welcome. Rules for each row:

- Use the company's **own** privacy or opt-out page, and open it before you add it. Put the date in `last_checked`.
- Only add a contact email if it appears on the company's own page. Don't use addresses from third-party sites, scrapers or paid directories.
- Don't copy from commercial or proprietary lists, or from any service that charges for its list. Find entries from public sources: regulator reports and enforcement notices, companies' own privacy notices, and what you find yourself.
- Set `status` to `verified` if you opened the company's own page, `verified-link` if the link came from elsewhere, or `lead` if you only know the company exists. Say how you checked in `how_checked`.
- No personal information, and no notes about how a broker behaves that will go out of date. Notes should describe what the page offers.

**US or international broker missing?** Report it to [cvs0/data-brokers-list](https://github.com/cvs0/data-brokers-list).

**Improving the skill?** Open a pull request, and keep to these points:

- **Stay generic.** Don't add notes about how a particular broker behaves. They go out of date, and the page itself is the better guide. The one exception is the short list of major site names in `finding-listings.md`.
- **No scripts or installs.** The skill is plain instructions, so that anyone with Claude Desktop can use it.
- **No personal information**, including in examples, screenshots and issue reports. Use Jane Sample and jane@example.com.
- **Keep the safety rules** in `SKILL.md`. Changes to them need a clear reason.
- **Keep `SKILL.md` under 500 lines.** Put detail in `references/`.

Before you submit, try the skill in a new chat and say what you tested.
