require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const port = process.env.PORT || 4000;

const userRoute = require("./routes/userRoute");
const postRoute = require("./routes/postRoute");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose.connect(process.env.BLOG_WEBPAGE_DB_URI)
    .then(() => console.log('Now connected to MongoDB Atlas.'))
    .catch(err => console.error('MongoDB connection error:', err));

app.use("/posts", postRoute);
app.use("/users", userRoute);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`API is now online on port ${port}`);
    });
}

module.exports = { app, mongoose };
