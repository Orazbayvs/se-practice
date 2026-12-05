# StockCheck code-based version

This is a dependency-free JavaScript implementation of the inventory lookup contract in
`../report.md` §2.3. The catalog is fictional and read-only.

## Test the rules

From the repository root:

```sh
cd sis-06/code
node --test tests/reorder.test.js
```

## Run the browser app

From the repository root:

```sh
cd sis-06/code
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. Enter a SKU and select **Check stock**. The app
uses the browser's built-in JavaScript modules; it has no build step or third-party packages.
