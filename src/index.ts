import express, { Request, Response } from "express";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "working fine..." });
});

app.listen(5000, () => {
  console.log("server is running on port:5000");
});
