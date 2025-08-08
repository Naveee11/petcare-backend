const express = require("express");
require('dotenv').config();
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const petRoutes = require("./routes/petRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

const {
  user_dev_url,
  admin_dev_url,
  user_prod_url,
  admin_prod_url,
  NODE_ENV,
} = process.env;

const corsOptions = {
  credentials: true,
  origin: function (origin, callback) {
    if (!origin || NODE_ENV === "development") {
      callback(null, true);
    } else {
      const allowedOrigins = [
        user_dev_url,
        user_prod_url,
      ];
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origin not allowed by CORS"));
      }
    }
  },
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/pets", petRoutes);

app.get("/", (req, res) => {
  res.status(200).send(
    `<html>
       <head>
         <title>
           Pet Care Server
         </title> 
       </head>
       <body>
        <h1>Pet Care Server</h1>
        <h2>Developed by Navin Biju</h2>
       </body>
    </html>`
  );
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Server error");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
