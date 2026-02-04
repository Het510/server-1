const express = require("express");

const app = express();

const users = [
  { id: 1, name: "Arjun", role: "student" },
  { id: 2, name: "Priyesha", role: "mentor" },
  { id: 3, name: "Het", role: "mentor" },
  { id: 4, name: "Dhruv", role: "student" },
  { id: 5, name: "Jal", role: "mentor" },
  { id: 6, name: "Harsh", role: "student" }
];

app.get("/", (req, res) => {
  res.send("Express server is running");
});

app.get("/users/test/:users_id", (req, res) => {
    console.log("this is req:",req);
  res.status(200).json(users);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
