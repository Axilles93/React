// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const port = 5000;

// CORS-u aktiv edirik
app.use(cors());

// JSON məlumatları qəbul etmək üçün middleware
app.use(express.json());

// Sadə yaddaş (Database)
let users = [];

// 1. GET - İstifadəçiləri göstərmək
app.get("/users", (req, res) => {
  res.json(users);
});

// 2. POST - Yeni istifadəçi əlavə etmək
app.post("/users", (req, res) => {
  const { email, password } = req.body;
  const newUser = { email, password };
  users.push(newUser);
  res.status(201).json(newUser); // Yeni istifadəçi yaradıldıqdan sonra cavab qaytarılır
});

// 3. PUT - İstifadəçini tamamilə yeniləmək
app.put("/users/:email", (req, res) => {
  const { email } = req.params;
  const { password } = req.body;

  let user = users.find((u) => u.email === email);
  if (user) {
    user.password = password;
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// 4. PATCH - İstifadəçini qismən yeniləmək
app.patch("/users/:email", (req, res) => {
  const { email } = req.params;
  const { password } = req.body;

  let user = users.find((u) => u.email === email);
  if (user) {
    if (password) user.password = password;
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// 5. DELETE - İstifadəçini silmək
app.delete("/users/:email", (req, res) => {
  const { email } = req.params;

  users = users.filter((u) => u.email !== email);
  res.status(204).send(); // No content
});

// Serveri başladın
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
