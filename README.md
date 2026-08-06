# Smart Waste Collection System
### Tamil Nadu Municipal Corporation — IoT-Based Bin Monitoring Platform

---

## 🚀 How to Run Locally (Step-by-Step)

### Step 1 — Install Node.js
Download from: https://nodejs.org  
Choose the **LTS version** (e.g. 20.x). Install it normally.

After install, open **Command Prompt** (Windows) or **Terminal** (Mac/Linux) and verify:
```
node --version
npm --version
```
Both should show a version number.

---

### Step 2 — Extract this ZIP
Extract the `smart-waste-app` folder anywhere on your computer  
(e.g. Desktop or Documents).

---

### Step 3 — Open Terminal in the project folder
**Windows:** Right-click inside the `smart-waste-app` folder → "Open in Terminal"  
**Mac:** Right-click → "New Terminal at Folder"

---

### Step 4 — Install dependencies
```bash
npm install
```
Wait for it to finish (may take 1-2 minutes first time).

---

### Step 5 — Start the app
```bash
npm start
```

The browser will automatically open at:  
**http://localhost:3000**

---

## 🔑 Login Credentials

| Role  | Username | Password | Access |
|-------|----------|----------|--------|
| Admin | admin    | admin123 | All cities, all bins, schedule management |
| User 1| user1    | user123  | Chennai / Anna Nagar |
| User 2| user2    | user123  | Coimbatore / RS Puram |

---

## 📱 Features

### Admin Features
- View all 48 bins across 8 Tamil Nadu cities
- Filter by city and street, search by bin ID
- Edit collection schedule (time, interval, collector name)
- City Map — district-level overview
- LIVE mode — bin levels simulate IoT updates every 3 seconds
- Performance reports by city

### User Features
- View real-time bin status on registered street
- Receive notifications: 15 min before pickup + overflow alerts
- View collection schedule and collector info
- Manage profile

---

## 🏙️ Cities Covered
Chennai · Coimbatore · Madurai · Trichy · Salem · Tirunelveli · Vellore · Erode

---

## 🛠️ Tech Stack
- **Frontend:** React 18, CSS3
- **State:** React Hooks (useState, useEffect, useRef)
- **Fonts:** Inter (Google Fonts)
- **IoT Device Code:** See `NodeMCU_Firmware.ino` (separate file)

---

## 📁 Project Structure
```
smart-waste-app/
├── public/
│   └── index.html          ← HTML shell (no Claude branding)
├── src/
│   ├── index.js            ← React entry point
│   ├── App.js              ← Main application
│   ├── App.css             ← All styles
│   └── data.js             ← Tamil Nadu data, users, bin generator
├── package.json
└── README.md
```

---

## ❓ Troubleshooting

| Problem | Solution |
|---------|----------|
| `npm: command not found` | Install Node.js from nodejs.org |
| Port 3000 already in use | Press Y when asked to use another port |
| Blank white screen | Clear browser cache (Ctrl+Shift+R) |
| Slow first load | Normal — React compiles on first run |

---

*Project by: Sathya Eswari K · Shwetha S M · Siva Ranjani S · Sri Sivadharshini S*  
*PSNA College of Engineering & Technology, Dindigul — 2024-25*
