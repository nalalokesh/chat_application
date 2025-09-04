// import express from "express";
// import authRoutes from "./routes/auth.route.js";
// import dotenv from "dotenv";
// import cors from "cors";
// import path from "path";
// import {connectDB} from "./lib/db.js";
// import cookieParser from "cookie-parser";
// import messageRoutes from "./routes/message.route.js";
// import { app, server } from "./lib/socket.js";
// dotenv.config();
// const __dirname = path.resolve();
// // const app = express();
// const port = process.env.PORT;
// app.use(express.json());
// app.use(cookieParser());
// app.use("/api/auth",authRoutes);
// app.use("/api/message",messageRoutes);
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//   })
// );

// if (process.env.NODE_ENV === "production") {
//   app.use(express.static(path.join(__dirname, "../frontend/dist")));

//   app.get("*", (req, res) => {
//     res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
//   });
// }


// server.listen(port,()=>{
//     console.log("server is running on port :",port);
//     connectDB();
// })




//after making changes
import express from "express";
import authRoutes from "./routes/auth.route.js";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import messageRoutes from "./routes/message.route.js"; // Corrected import name for consistency
import { app, server } from "./lib/socket.js";

dotenv.config();

const __dirname = path.resolve();
const port = process.env.PORT || 5001; // Added a fallback port

// --- MIDDLEWARE SETUP ---

// [FIX] Moved CORS middleware to the top, BEFORE routes.
// This is essential for it to apply to your API requests.
app.use(
  cors({
    origin: "http://localhost:5173", // Your frontend URL
    credentials: true, // To allow cookies
  })
);

app.use(express.json({ limit: "5mb" })); // To parse JSON bodies, increased limit for images
app.use(cookieParser()); // To parse cookies

// --- API ROUTES ---
app.use("/api/auth", authRoutes);
// [FIX] Changed route from /api/message to /api/messages for consistency with frontend calls
app.use("/api/messages", messageRoutes); 

// --- DEPLOYMENT CONFIGURATION ---
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

server.listen(port, () => {
  console.log("Server is running on port:", port);
  connectDB();
});