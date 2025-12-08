// // const express = require("express");
// // const mongoose = require("mongoose");
// // const dotenv = require("dotenv");
// // const cors = require("cors");

// // dotenv.config();

// // const app = express();

// // // Middlewares

// // app.use(cors({
// //     origin: 'http://localhost:3173',
// //     credentials: true,               
// // }));

// // app.use(express.json());

// // // Routes
// // const authRoutes = require("./routes/auth");
// // app.use("/api/auth", authRoutes);

// // // MongoDB Connection
// // mongoose.connect(process.env.MONGO_URI)
// //   .then(() => console.log("MongoDB connected"))
// //   .catch((err) => console.error('MongoDB connection error:', err));

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const dotenv = require('dotenv');

// dotenv.config();

// const app = express();

// // Middleware
// app.use(express.json());

// // Allow React frontend on port 3173
// app.use(cors({
//   origin: 'http://localhost:3173',
//   credentials: true,
// }));

// // Routes
// const authRoutes = require('./routes/auth');
// app.use('/api/auth', authRoutes);

// // MongoDB connection
// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log('✅ MongoDB connected'))
// .catch((err) => console.log('❌ MongoDB connection error:', err));

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

