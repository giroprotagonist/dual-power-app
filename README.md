# Dual Power Resource Network

A decentralized, local-first platform for sharing resources (tools, time, knowledge), built with a "Dual Power" architecture: **Local Autonomy + Global Federation.**

## The Dual Power Architecture

### 1. Local Autonomy (P2P Mesh)
The frontend app is a **Local-First Progressive Web App**. 
*   **Offline First:** Data is stored on your device using IndexedDB.
*   **P2P Sync:** Neighbors sync directly with each other via **WebRTC** and **CRDTs (Yjs)**. 
*   **Resilience:** Works without a central server or even a global internet connection.

### 2. Global Federation (ActivityPub Bridge)
An optional bridge server allows the local community to connect to the **Fediverse**.
*   **Global Discovery:** Local resources can be broadcast as Activities to the wider world (Mastodon, etc.).
*   **Dual Power:** You maintain 100% control of your local data while still being able to "shout" to the global network.

## Tech Stack
*   **Frontend:** HTML5, CSS3, ES Modules
*   **P2P/CRDT:** [Yjs](https://yjs.dev/), [y-webrtc](https://github.com/yjs/y-webrtc), [y-indexeddb](https://github.com/yjs/y-indexeddb)
*   **Bridge:** Node.js, Express, ActivityPub Protocol

## Getting Started

### 1. Run the Frontend
You can open `index.html` directly in any modern browser. To test P2P sync, open the same file in two different browser windows or devices.

### 2. Run the Bridge (Optional)
```bash
cd dual-power-app
node bridge.js
```

## Why?
To replace centralized, corporate-owned sharing platforms with community-owned, resilient, and equitable infrastructure. **Local works Global.**
