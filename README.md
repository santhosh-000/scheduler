# Scheduler – Designer Task Management Desktop Software

Scheduler is a desktop application built for companies that manage multiple designers and multiple clients.  
It helps designers plan weekly targets, track daily work, monitor monthly progress, and generate structured reports — all stored locally using CSV files.

---

## 🏢 Use Case

Designed for office environments where:

- Multiple designers work under one company
- Each designer manages multiple clients
- Every client has fixed weekly poster and reel targets
- Monthly performance tracking is required

---

## ⚙️ Core Workflow

### 👤 Designer Setup
- Designer enters their name
- A dedicated folder is automatically created
- Designers can create and manage multiple clients

### 📋 Client Configuration
- Set weekly poster target
- Set weekly reel target
- Monthly target auto-calculates
- Manually configure month start and end date
- Calendar adjusts based on selected month

### 📅 Daily Task Marking
Click a date in the calendar → A popup appears with:

- Poster
- Reel
- Both
- Extra Work
- Leave

- Marking Poster/Reel increases progress count
- Monthly target progress updates automatically

### 📝 Extra Work & Leave
- Extra Work → Opens text box → Saves detailed note
- Leave → Opens reason box → Saved as leave record

---

## 📊 Reports

- View monthly report for each client
- Download report as a text file
- Track completed work vs target

---

## 💾 Data Storage Architecture

- No external database used
- Fully offline system
- Each Designer → Separate folder
- Each Client → Separate CSV file
- All data stored locally using File System

---

## 🛠️ Tech Stack

- Electron (Desktop Application Framework)
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- File System (CSV-based storage)

---

## 🚀 Key Highlights

- Multi-designer support
- Multi-client management
- Weekly & monthly target tracking
- Calendar-based task marking
- Automatic progress calculation
- Structured CSV data organization

---
