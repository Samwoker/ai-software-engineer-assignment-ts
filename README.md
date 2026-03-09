# AI Software Engineer Assignment (JS/TS)

## Overview

This project demonstrates a minimal bug investigation and fix in a small TypeScript codebase.
The goal is to ensure the application runs reliably in both local and clean CI environments and that tests reproduce and validate the fix.

The repository includes:

* A small HTTP client implementation
* Automated tests reproducing an authentication bug
* A minimal, reviewable fix
* A Docker environment that runs tests automatically

---

## Running Tests Locally

### 1) Install dependencies

```bash
npm install
```

### 2) Run tests

```bash
npm run test
```

The test suite should pass completely.

---

## Running Tests with Docker (Clean Environment)

### 1) Build the Docker image

```bash
docker build -t assignment .
```

### 2) Run the test suite inside the container

```bash
docker run --rm assignment
``` 

The container will automatically execute the test suite using:

```
CMD ["npm", "test"]
```

No manual interaction is required.

---

## Project Structure

```
src/            Application code
tests/          Test suite
Dockerfile      CI-style execution environment
README.md       Usage instructions
EXPLANATION.md  Bug explanation and reasoning
```

---

## Notes

* Dependency versions are pinned exactly in `package.json`
* No lockfiles are committed
* Docker runs the tests in a clean, reproducible environment
* The fix is intentionally minimal and reviewable
