const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/crmDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
const leadRoutes = require("./routes/leadRoutes");
app.use("/api/leads", leadRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});