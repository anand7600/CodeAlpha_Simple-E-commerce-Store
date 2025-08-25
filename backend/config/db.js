// backend/config/db.js

const mongoose = require('mongoose');

// This function connects the application to the MongoDB database.
const connectDB = async () => {
  try {
    // mongoose.connect returns a promise, so we use await.
    // process.env.MONGO_URI is the connection string from our .env file.
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // If the connection is successful, log a confirmation message.
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If there's an error during connection, log the error and exit the process.
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit with a non-zero status code to indicate an error.
  }
};

// Export the connectDB function to be used in other parts of the application.
module.exports = connectDB;
