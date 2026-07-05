import express from 'express'; //👈 This menthod is from module js
//OR
//const express = require("express"); //👈 This is from common js
const app = express();

app.use(express.static('dist'));

// app.get('/', (req, res) => {
//     res.send('<h1>Server is running</h1>');
// });

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: "First joke",
            content: 'What do you call a fish with no eyes? (1)',

        },
        {
            id: 2,
            title: "Second joke",
            content: 'What do you call a fish with no eyes? (2)',
        },
        {
            id: 3,
            title: "Third joke",
            content: 'What do you call a fish with no eyes? (3)',
        },
        {
            id: 4,
            title: "Fourth joke",
            content: 'What do you call a fish with no eyes? (4)',
        },
        {
            id: 5,
            title: "Fifth joke",
            content: 'What do you call a fish with no eyes? (5)',
        }
    ]

    res.json(jokes);
})

const port = process.env.PORT || 3000; //Ya to env variable se value le lo ya agr nhi mil rha to 3000 use krlo

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});