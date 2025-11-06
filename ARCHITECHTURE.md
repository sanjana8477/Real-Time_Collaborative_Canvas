# 🏗️ Architecture Overview — Real-Time Collaborative Drawing Canvas (ScribbleSuite)

## 📜 1. System Overview

The **Real-Time Collaborative Drawing Canvas (ScribbleSuite)** is a web-based multi-user drawing application that allows multiple users to draw simultaneously on a shared canvas.  
The app is built using **Next.js (React)** for the frontend and **Socket.io** for real-time communication, both deployed together on **Vercel**.

Users can:
- Draw with brushes of different colors and stroke widths.
- See other users’ live cursors on the canvas.
- Undo or redo drawing actions globally across all connected users.
- Collaborate seamlessly in real time with minimal latency.

---

## ⚙️ 2. High-Level Architecture

