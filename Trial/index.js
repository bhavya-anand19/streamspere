const express = require('express');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.get("/", (req, res) => {
    res.send("<h1> WELCOME TO MY FIRST SERVER!! </h1>");
})