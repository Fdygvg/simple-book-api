import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

//port
const port = process.env.PORT;

//app
const app = express();
app.use(express.json())
app.use("/api/books", bookRoutes.getRouter());

app.listen(port, () => {
  console.log(`The Server Is Running By Gods Grace On Port ${port}`);
});
