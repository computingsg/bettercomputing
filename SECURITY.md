# Security

## Report a problem

Please report a weakness in private. Write to huatbigbig@computing.sg, and say which page it is on and how to see it. Please don't open a public issue, because everyone can read it before it is fixed.

## How the site is protected

- It is a set of plain files. There is no server, database, account or password of its own to break into.
- Learners' work stays in their own browser. The site does not collect it.
- Every page carries a Content Security Policy, written by `tools/pages.py`. The browser refuses scripts that are typed into a page or come from an unlisted site.
- Fonts and Python are served from this repository. Larger Python packages come from the jsDelivr CDN, and each is checked against a SHA-256 fingerprint before it runs.
- Learners' Python runs in a worker, and their web pages in a sandboxed frame, so neither can reach the page around it.
- `tools/secure.py` checks these rules. GitHub runs it on every push and every week.

## Rules for changes

- Put scripts in files, and add events with `addEventListener`. An inline `<script>` or `onclick=""` will not run.
- Don't load scripts, styles or fonts from another site. Keep a copy here, with its licence.
- Pass text that a learner typed through `textContent`, `h()`, `rich()` or `esc()`. Never give it to `innerHTML` or `html:` as it is.
- Never commit a key, password or learner's details. This repository is public, and its history keeps everything. If a key gets in, cancel the key first, and then remove it.
- Run `python3 tools/secure.py` before you push.
