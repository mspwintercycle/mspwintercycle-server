// Example using Express.js
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mapcreateRoute from "./routes/mapcreate.js";
import submitRoute from "./routes/submitroute.js";
import cors from "cors";
import fs from "node:fs";

fs.mkdirSync("./reports", { recursive: true });

const app = express();

const corsOptions = {
  origin: ['https://mspwintercycle-frontend-production.up.railway.app', 'https://mspwintercycle.bike'], // Allowed frontend URLs
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
};

app.use(cors(corsOptions));

// Example defining a route in Express
app.get('/', (req, res) => {
    res.send('<h1>Hello, Express.js Server!</h1>');
});

app.use(express.json());
app.use("/mapcreate", mapcreateRoute);
app.use("/submitroute", submitRoute);

// Example specifying the port and starting the server
const port = process.env.PORT || 3000; // You can use environment variables for port configuration
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});