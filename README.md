
# 📊 OmniBilling Suite

OmniBilling Suite is a professional, high-performance Admin Dashboard and Invoice Generation application. Built using modern frontend technologies like **React 19**, **Vite**, **Chakra UI**, and **Zustand**, this application helps businesses manage products, categories, clients, and seamlessly build dynamic invoices with persistent local caching.

---

## 🚀 Key Features

*   **🔒 Secure Protected Routing:** Built-in authentication guard that protects admin features from unauthorized access.
*   **📊 Interactive Admin Dashboard:** High-level summary views of your business analytics.
*   **🗂️ Category & Product Management:** Full CRUD-like interfaces to organize inventory with custom SKUs and HSN codes.
*   **👥 Client Directory:** Dedicated ledger to manage client information including GSTIN, Address, and State Codes.
*   **🧾 Advanced Invoice Builder:** Add products dynamically, compute taxes, and build invoices in real-time.
*   **💾 Global State & Persistence:** Powered by Zustand and state persistence to keep data secure across browser refreshes.
*   **📱 Responsive Global UI:** Sleek, fully responsive Sidebar & Navbar ecosystem managed via Chakra UI layout engines.

---



![Uploading screencapture-localhost-5173-admin-products-2026-06-01-18_26_59.jpg…]()
<img width="1366" height="700" alt="screencapture-localhost-5173-admin-categories-2026-06-01-18_26_45" src="https://github.com/user-attachments/assets/74ae9423-6bef-45a7-9bd7-40621712eb9d" />

<img width="1366" height="641" alt="screencapture-localhost-5173-login-2026-06-01-18_26_19" src="https://github.com/user-attachments/assets/334c17c5-11f4-4632-9fde-b01a3e6c28db" />
<img width="1366" height="641" alt="screencapture-localhost-5173-login-2026-06-01-18_23_25" src="https://github.com/user-attachments/assets/3f55bb52-75ee-4d0f-8cbd-c1af68f1e9d9" />



## 🛠️ Tech Stack & Dependencies

### Core Frameworks
*   **React 19** (`^19.2.6`) - Modern Component Architecture
*   **Vite 8** (`^8.0.12`) - Lightning-fast bundling and development server
*   **React Router DOM v7** (`^7.15.1`) - Declarative client-side routing and protected routes layout

### UI & Styling
*   **Chakra UI v3** (`^3.35.0`) - Accessible and modular component design ecosystem
*   **Framer Motion** (`^12.40.0`) - Fluid components and micro-interactions
*   **SASS** (`^1.100.0`) - Modular CSS styling preprocess architecture
*   **React Icons** (`^5.6.0`) - Premium iconography vectors

### State & Data Management
*   **Zustand v5** (`^5.0.13`) - Ultra-lightweight global state framework with local storage binding
*   **Axios** (`^1.16.1`) - HTTP Client for future API integrations

---

## 🔐 Default Credentials

To access the protected admin routes, log in with the following default credentials on the secure login interface:

*   **Email:** `admin@omnibilling.com`
*   **Password:** `admin123`

---

## ⚙️ Getting Started & Installation

Follow these steps to set up and run the project locally:

### 1. Clone the repository and navigate into it
```bash
cd omnibilling-suite

Install all required dependencies
npm install
Run the application in development mode
npm run dev

Once started, the application will typically be accessible at http://localhost:5173/

Build the application for production
Bash
npm run build

