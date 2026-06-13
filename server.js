const express = require("express");

const app = express();

app.use(express.static("public"));

const users = [
    { id: 1, name: "Sai Neha" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Priya" }
];

app.get("/api/users", (req, res) => {
    res.json(users);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});