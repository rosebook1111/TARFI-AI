# TARFI AI — Your Personal Assistant

TARFI AI is a web-based personal AI assistant with a chat interface and a Python **FastAPI** backend. It uses **Google Gemini** to generate responses.

This repository contains the frontend, backend, and the configuration needed to run the project on your own computer.

---

## Project Preview

Here is a glimpse of TARFI AI's frontend interface.

### 1. TARFI AI — Homepage

![TARFI AI Homepage](ss/1.png)

### 2. TARFI AI — Interface Preview

![TARFI AI Interface](ss/2.png)

---

## Features

- Chat interface for sending prompts to TARFI AI
- Google Gemini integration through the backend
- Suggested prompts on the welcome screen
- New Conversation button to clear the current chat
- Responsive interface built with HTML and CSS

> **Current scope:** The working AI chat is connected to the backend. The Study Assistant, Writing Assistant, File Analysis, Voice Assistant, attachment, and Settings controls are currently interface elements/placeholders; they are not implemented as separate features yet.

## Project Structure

```text
TARFI-AI-My-AI-Assistant/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env                 # Create this file yourself; do not upload it
│
├── frontend/
│   ├── index.html
│   ├── app.js
│   └── style.css
│
├── My-AI-Assistant.code-workspace
├── .gitignore
└── README.md
```

The files `TARFI AI.html` and `TARFI AI.js` at the project root are duplicate copies of the frontend HTML and JavaScript. To run the application, use the files inside `frontend/`.

---

## Requirements

Install the following before starting:

1. **Python 3.10 or newer**
2. **Visual Studio Code** (recommended, not compulsory)
3. A modern browser, such as Chrome, Edge, or Firefox
4. The **Live Server** extension in VS Code
5. A **Google Gemini API key**

You will need an internet connection for Gemini responses.

---

# How to Run TARFI AI on Your Computer

Follow these steps in order. You need to run the backend and frontend separately, and keep both running while you use the app.

## Step 1 — Extract the Project

1. Download the project ZIP file to your computer.
2. Right-click the ZIP file and choose **Extract All...** on Windows (or use your computer's archive utility).
3. Open the extracted `TARFI-AI-My-AI-Assistant` folder.
4. Keep the folder in a location you can easily find, such as Documents or Desktop.

Do not try to run the project while it is still inside the ZIP file.

## Step 2 — Open the Project in VS Code

1. Open Visual Studio Code.
2. Select **File → Open Folder...**.
3. Choose the extracted `TARFI-AI-My-AI-Assistant` folder.
4. Make sure you open the main project folder, not just the `backend` or `frontend` folder.
5. If VS Code asks whether you trust the authors of the files, choose the option appropriate for files you have inspected.

## Step 3 — Create Your Gemini API Key

1. Open Google AI Studio: https://aistudio.google.com/app/apikey
2. Sign in to your Google account.
3. Create an API key.
4. Copy the key and keep it private.

**Important:** Do not paste your API key into `main.py`, `app.js`, `index.html`, or any other frontend file. The key belongs only in the backend environment file.

## Step 4 — Create the Backend .env File

1. In VS Code, find the `backend` folder in the Explorer panel.
2. Create a new file inside `backend` named exactly:

```text
.env
```

3. Add this line:

```env
GEMINI_API_KEY=PASTE_YOUR_GEMINI_API_KEY_HERE
```

4. Replace `PASTE_YOUR_GEMINI_API_KEY_HERE` with your actual Gemini API key.
5. Do not add quotation marks.
6. Save the file.

The backend reads this value from `backend/.env`.

**Never upload this file to GitHub.** It contains your private API key.

## Step 5 — Open a Terminal in VS Code

1. In VS Code, select **Terminal → New Terminal** from the top menu.
2. A terminal panel will open at the bottom.
3. Make sure the terminal is in the main project folder.

Its path should end with:

```text
TARFI-AI-My-AI-Assistant
```

If the terminal is in a different folder, use `cd` to move into the project folder.

Example:

```powershell
cd path\to\TARFI-AI-My-AI-Assistant
```

Replace the example path with the actual location on your computer.

## Step 6 — Create a Python Virtual Environment

A virtual environment keeps this project's Python packages separate from other Python projects.

**Windows:**

```powershell
py -m venv .venv
```

If `py` is not recognized, try:

```powershell
python -m venv .venv
```

**macOS / Linux:**

```bash
python3 -m venv .venv
```

A `.venv` folder will be created in the project root.

## Step 7 — Activate the Virtual Environment

Run the command for your operating system.

**Windows (PowerShell):**

```powershell
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation because of its execution policy, you can use Command Prompt instead:

```bat
.venv\Scripts\activate.bat
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

When activation succeeds, you should see `(.venv)` at the beginning of the terminal prompt.

## Step 8 — Install the Backend Packages

From the project root, run:

```bash
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt
```

Wait until installation finishes.

The requirements file installs FastAPI, Uvicorn, the Google GenAI SDK, and python-dotenv.

## Step 9 — Start the Backend Server

In the same terminal, run:

```bash
cd backend
python -m uvicorn main:app --reload
```

You should see a message saying that Uvicorn is running at:

```text
http://127.0.0.1:8000
```

**Keep this terminal open.** Closing it or pressing `Ctrl + C` stops the backend.

### Check That the Backend Is Running

Open this address in your browser:

http://127.0.0.1:8000/

You should see:

```json
{"message":"TARFI AI backend is running!"}
```

You can also open the automatic API documentation at:

http://127.0.0.1:8000/docs

## Step 10 — Start the Frontend

The frontend must be served from a local web server on port **5500**, because that is the address allowed by the backend's CORS configuration.

1. Return to VS Code.
2. In the Explorer panel, open the `frontend` folder.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. Your browser should open the frontend at an address similar to:

```text
http://127.0.0.1:5500/
```

It may instead use:

```text
http://localhost:5500/
```

Both addresses are allowed by the backend.

**Important:** Do not open `index.html` by double-clicking it or using a `file:///` address. Use Live Server on port 5500.

## Step 11 — Test TARFI AI

1. Confirm that the backend terminal is still running.
2. Confirm that the frontend is open through Live Server.
3. Type a message into **Ask TARFI anything...**
4. Press Enter or click the send arrow.
5. TARFI AI should return a Gemini-generated response.

You can also click one of the suggested prompts on the welcome screen.

---

# Starting TARFI AI Next Time

After the first setup, you do not need to create the virtual environment or reinstall packages again unless you delete `.venv` or change the dependencies.

Each time you want to use TARFI AI:

### 1. Open the Project

Open Visual Studio Code and select the main `TARFI-AI-My-AI-Assistant` folder.

### 2. Open a Terminal

Select **Terminal → New Terminal**.

### 3. Activate the Virtual Environment

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

### 4. Start the Backend

```bash
cd backend
python -m uvicorn main:app --reload
```

Keep the backend terminal open.

### 5. Start the Frontend

1. Return to VS Code.
2. Open the `frontend` folder.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

Your TARFI AI interface should now open in your browser.

To stop the backend, click its terminal and press `Ctrl + C`.

---

# Troubleshooting

## 1. TARFI AI Cannot Connect to the Backend

- Check that the backend terminal is still running.
- Check that the backend is available at http://127.0.0.1:8000/.
- Make sure the frontend is opened using Live Server at port `5500`.
- Do not use a `file:///` address.
- Check the backend CORS configuration if you changed the frontend port.

## 2. TARFI AI Is Not Configured Yet

The backend cannot find `GEMINI_API_KEY`.

- Check that the file is named `backend/.env`.
- Check that it contains `GEMINI_API_KEY=your_actual_key`.
- Make sure there are no extra spaces around the `=`.
- Restart Uvicorn after changing `.env`.

## 3. Gemini Returns an Error

- Check your internet connection.
- Confirm that the API key is valid.
- Confirm that Gemini API access is available for your Google account.
- Check the backend terminal for error details.
- Restart the backend after changing the API key.

## 4. Python or Py Is Not Recognized

Python may not be installed or may not be added to your system PATH.

Install Python from:

https://www.python.org/downloads/

Reopen VS Code after installation.

## 5. Uvicorn or a Python Package Is Not Found

- Activate `.venv` first.
- From the project root, run:

```bash
python -m pip install -r backend/requirements.txt
```

- Start the server with:

```bash
python -m uvicorn main:app --reload
```

Run this server command from inside the `backend` folder.

## 6. PowerShell Does Not Allow Virtual Environment Activation

Use Command Prompt in VS Code and run:

```bat
.venv\Scripts\activate.bat
```

## 7. Port 8000 or 5500 Is Already in Use

Close the other application using that port.

The current frontend code expects the backend at:

```text
http://127.0.0.1:8000
```

The backend currently allows frontend origins on port `5500`.

If you change either port, update the corresponding URL and CORS settings as well.

---

# Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Interface design and styling |
| JavaScript | Frontend functionality |
| Python | Backend programming |
| FastAPI | Backend API framework |
| Uvicorn | Local development server |
| Google Gemini | AI response generation |
| Google GenAI SDK | Gemini integration |
| python-dotenv | Environment variable management |

# API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Confirms that the backend is running |
| POST | `/api/chat` | Sends a message to Gemini and returns the assistant reply |

The chat endpoint accepts JSON in this format:

```json
{
  "message": "Explain artificial intelligence."
}
```

A successful response has this format:

```json
{
  "reply": "The generated assistant response..."
}
```

---

# Security Notes

- **Never publish your Gemini API key.** Keep it in `backend/.env` only.
- Do not commit `.env` to GitHub.
- The repository's `.gitignore` excludes `.env` files, but always check the GitHub file list before pushing.
- If a real API key has already been uploaded to GitHub or shared in a ZIP, revoke it and create a new one in Google AI Studio.
- Removing the file in a later commit does not remove it from earlier Git history.
- Never put secret keys in frontend JavaScript or HTML. Anything in the frontend can be viewed by visitors.
- This project is currently configured for local development. Do not treat the development server as a production deployment.

---

# Additional Notes

- The backend currently requests the Gemini model `gemini-3.5-flash-lite` in `backend/main.py`.
- The frontend calls the backend at `http://127.0.0.1:8000/api/chat`.
- The backend CORS configuration currently permits `http://127.0.0.1:5500` and `http://localhost:5500`.
- If you change these addresses or the model name, update the relevant code and verify that the selected Gemini model is available to your API key.

---

**Made with curiosity and code — TARFI AI.**