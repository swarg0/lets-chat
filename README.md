# Connectify 💬

A full-stack real-time chat application that allows users to communicate instantly, manage profiles, see online users, and create chat rooms.

## 🚀 Features

- User registration and login
- Firebase Authentication
- Real-time messaging
- Create and manage chat rooms
- Online user status
- User profile management
- Avatar support
- Search functionality
- Emoji picker
- Dark mode

## 🛠️ Technologies Used

### Frontend
- React.js
- Tailwind CSS
- Firebase Authentication

### Backend
- Node.js
- Express.js
- Socket.io

### Database
- MongoDB Atlas
- Mongoose

## ⚙️ How It Works

1. Users register or log in using Firebase Authentication.
2. Firebase verifies the user's identity.
3. The React frontend communicates with the Express backend through REST APIs.
4. MongoDB stores chat rooms and messages.
5. Socket.io enables real-time communication between connected users.
6. The application tracks online users using Socket.io connections.

## 📂 Project Structure

```text
lets-chat/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   └── routes/
│
├── package.json
└── README.md