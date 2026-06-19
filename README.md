# Taskorg-Assign-Tasks-Swiftly
Daily tasks or important events are pinned down on app dashboard which can later be alerted on what time till the task is to be done .

A lightweight, full-stack web application built from scratch to schedule daily tasks and automatically calculate deadlines. This project features a clean, modal-driven front-end layout that communicates asynchronously with a local Python backend server.

---

## 🚀 Features

* **Layered Modal UI:** A clean interface that stays hidden until the floating action button is triggered, dimming the workspace background automatically.
* **Dynamic Deadline Processing:** Accepts task name along with custom intervals (Days, Hours, Minutes, Seconds) and calculates precise timestamps using Python's core scheduling engines.
* **Dynamic DOM Injection:** Displays newly calculated tasks dynamically on the screen as standalone tracking cards without requiring full webpage reloads.
* **Auto-Incrementing Task Numbers:** Tracks and prints sequential ID headers (`Task #1`, `Task #2`) across active tracking cycles.
* **Responsive Input Alignment:** Utilizes CSS Grid properties ensuring perfect vertical alignment across labels and input boundaries.

---

## 📂 Project Architecture

The app follows a standard Flask directory convention to handle static stylistic layers and underlying functional routes:

```text
my_todo_app/
│
├── app.py                 # Core Python Flask backend server layout
├── README.md              # Project documentation and run guide
│
├── templates/
│   └── index.html         # Document structural layers (Workspace & Input Modal)
│
└── static/
    ├── style.css          # Presentation layers, padding balances, and grid layouts
    └── script.js          # Client-side operations, event triggers, and API Fetch handling

#Technical Stack
Backend Framework: Python 3.8+ & Flask

Frontend Technologies: Vanilla JavaScript (ES6+), HTML5, and CSS3 (Flexbox & CSS Grid)

#Core Libraries: datetime and timedelta for microsecond-precise date modifications

⚙️ Setup and Installation Instructions
Follow these quick steps to get the local web server up and running on your machine:

1. Clone or Move to Your Project Folder
Open your system terminal or command prompt and navigate to your active development folder:
cd path/to/your/my_todo_app

2. Install Flask Dependency
Ensure you have Python installed, then install Flask via pip:
pip install flask

3. Launch the Server
Execute the Python script to fire up the local development engine:
python app.py

4. Open in Your Browser
Once the terminal displays * Running on http://127.0.0.1:5000, open your web browser and navigate to:
[http://127.0.0.1:5000](http://127.0.0.1:5000)
