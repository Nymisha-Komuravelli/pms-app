import express from "express";
import apiRouter from "./routes";
import connectDB from "./config/db";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

apiRouter(app);

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
