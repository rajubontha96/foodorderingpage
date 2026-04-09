# 🍔 Food Ordering App (Expo)

A cross-platform **Food Ordering Single Page Application** built using **React Native (Expo)**.
This app works seamlessly on **Android, iOS, and Web**, following modern UI/UX similar to food delivery apps like Swiggy/Zomato.

---

## 🚀 Features

* 📱 **Cross-platform support** (Android, iOS, Web)
* 📂 **Category-based menu navigation**
* 🔄 **Scroll syncing with categories**
* 🛒 **Add / Remove items from cart**
* ➕ **Quantity stepper (increase/decrease items)**
* 💾 **Cart state management using Context API**
* 🖼️ **Local images for reliable rendering**
* 🎯 **Pixel-perfect UI based on Figma design**
* ⚡ **Smooth performance using FlatList**

---

## 🧱 Tech Stack

* React Native (Expo)
* JavaScript (ES6+)
* Context API (State Management)
* React Native Components
* Expo CLI

---

## 📁 Project Structure

```
foodOrderingPage/
│── assets/              # Images (pizza, burger, drinks)
│── components/          # Reusable UI components
│   ├── CategoryList.js
│   ├── ProductList.js
│   ├── ProductItem.js
│   ├── CartButton.js
│── context/             # Global state (Cart)
│   └── CartContext.js
│── data/                # Static data
│   └── products.js
│── App.js               # Root component
│── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/food-ordering-app.git
cd food-ordering-app
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Run the app

```bash
npm start
```

---

## 🌐 Run on Web

Press:

```bash
w
```

or open:

```
http://localhost:8081
```

---

## 📱 Run on Mobile

* Install Expo Go
* Scan the QR code from terminal

---

## 🎯 Key Functionalities

### 🔹 Category Panel

* Mobile → Top horizontal list
* Web → Left sidebar

### 🔹 Scroll Sync

* Automatically highlights category based on scroll position

### 🔹 Cart System

* Add items → quantity increases
* Remove items → quantity decreases

---

## 🖼️ UI Highlights

* Clean card-based layout
* Image + Add button alignment
* Smooth spacing and typography
* Inspired by real-world apps (Swiggy / Zomato)

---

## ⚠️ Known Issues

* Android emulator requires proper SDK setup
* Expo Snack may cache assets (resolved using local images)

---

## 🚀 Future Enhancements

* ⭐ Product ratings
* 🔍 Search & filters
* 💳 Checkout screen
* 🌐 API integration
* 🎞️ Animations

---

## 👨‍💻 Author

**Prince Raja**

---

## 📄 License

This project is for learning and assignment purposes.
