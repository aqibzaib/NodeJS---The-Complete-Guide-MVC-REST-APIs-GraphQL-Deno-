import express, { urlencoded } from "express";
import submitRoutes from "./routes/submitRoutes.js";
import dataRoutes from "./routes/dataRoutes.js";

const app = express();
const PORT = 8081;

app.use(urlencoded({ extended: true }));

app.use(submitRoutes);
app.use(dataRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
