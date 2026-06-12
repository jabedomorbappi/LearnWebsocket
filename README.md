# 🌐 LearnWebsocket

A repository dedicated to understanding and implementing real-time communication using WebSockets. 

## 🚀 Overview
WebSockets provide a full-duplex communication channel over a single TCP connection. This project explores how to implement real-time features, replacing traditional HTTP polling with efficient, bi-directional data flow.

## 🛠 Tech Stack
* **Language:** Python
* **Concept:** WebSocket Protocol, Asynchronous Programming

## 📌 Key Concepts Covered
- **Handshake:** How the client establishes a connection with the server.
- **Event-Driven Architecture:** Handling messages, connections, and disconnections in real-time.
- **Bi-directional Flow:** Sending data from Server -> Client and Client -> Server simultaneously.

## 💡 Why WebSockets?
Unlike HTTP, where the client must ask for data, WebSockets allow the server to "push" updates to the client instantly. This is ideal for:
* Real-time notifications
* Live chat applications
* Collaborative editing tools
* Live data dashboards

## 🚀 How to Run
1. Clone this repository.
2. Ensure you have the necessary dependencies installed.
3. Run the server script:
```bash
   python server.py
