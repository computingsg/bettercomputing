# Pyodide 0.29.5

Python for the browser, copied without changes from the npm package `pyodide`, version 0.29.5. [Pyodide](https://github.com/pyodide/pyodide) is under the Mozilla Public License 2.0.

The site serves its own copy, so that a change on somebody else's server cannot change what learners run. Larger packages (NumPy, SciPy, scikit-learn, SQLite) still come from the jsDelivr CDN. Pyodide compares each one with the SHA-256 fingerprint in `pyodide-lock.json` and refuses a file that does not match.

To update: run `npm pack pyodide@<version>`, copy the same five files here, run `sha256sum pyodide* python_stdlib.zip > SHA256SUMS`, and change the version here, in `js/python.js` and in `tools/pages.py`. Then try a Python lab, a NumPy lab and an SQLite lab.
