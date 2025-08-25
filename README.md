# SJ Commerce: A Full-Stack E-commerce Website

This is a complete e-commerce web application built with a frontend in HTML, Tailwind CSS, and vanilla JavaScript, and a backend powered by Node.js, Express.js, and MongoDB.

## Features

- **Dynamic Product Listings**: Browse a catalog of products fetched from a MongoDB database.
- **Detailed Product View**: Click on any product to see a dedicated details page.
- **Full Shopping Cart**: Add/remove items and update quantities.
- **User Authentication**: Secure user registration and login with password hashing.
- **Persistent Login Sessions**: Users remain logged in for 30 minutes, even after refreshing the page.
- **User Profile Management**: Users can view their order history and add/update their shipping address.
- **Order Processing**: Logged-in users can simulate a checkout process, which creates an order on the server.
- **Contact Form**: A functional contact form that saves messages to the database.

## Technologies Used

- **Frontend**: HTML, Tailwind CSS, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Security**: `bcryptjs` for password hashing, `dotenv` for environment variables.

## How to Run Locally

### Prerequisites

- [Node.js](https://nodejs.org/) and [Git](https://git-scm.com/) installed.
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account.

### Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
    ```
2.  **Navigate into the project:**
    ```bash
    cd YOUR_REPOSITORY_NAME
    ```
3.  **Install backend dependencies:**
    ```bash
    cd backend
    npm install
    ```
4.  **Set up environment variables:**
    - Create a file named `.env` in the `backend` folder.
    - Add your MongoDB Atlas connection string to it:
      `MONGO_URI=mongodb+srv://...`
5.  **Start the backend server:**
    ```bash
    npm start
    ```
    The server will run on `http://localhost:3001`.

6.  **Launch the frontend:**
    - Navigate to the `frontend` folder.
    - Open the `index.html` file in your web browser.
