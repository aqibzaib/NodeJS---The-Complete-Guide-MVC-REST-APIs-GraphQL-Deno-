import { Router } from "express";
import { submissions } from "./dataStore.js";

const router = Router(); // ✅ CALL IT!

router.get("/data", (req, res) => {
  let rows = submissions
    .map((sub) => `<tr><td>${sub.name}</td><td>${sub.email}</td></tr>`)
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Submitted Data</title>
    </head>
    <body>
      <h1>Submitted Data</h1>
      <table border="1">
        <thead><tr><th>Name</th><th>Email</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p><a href="/submit">Submit More Data</a></p>
    </body>
    </html>
  `;

  res.send(html);
});

export default router;
