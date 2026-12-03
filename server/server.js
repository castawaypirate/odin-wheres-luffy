import express from "express";
import cors from "cors";
import gameRouter from "./routes/gameRouter.js";

const server = express();
const port = process.env.PORT || 8000;

server.use(express.json());
server.use(express.urlencoded({ extended: true }));

const allowedOrigins = process.env.CORS_ORIGIN;

server.use(
  cors({
    origin: [allowedOrigins],
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

server.use("/api", gameRouter);

server.use((req, res, next) => {
  return res.status(404).json([{ msg: "Where are you going, bruh?" }]);
});

server.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json([{ msg: "Something went very wrung, bruh!" }]);
});

server.listen(port, (error) => {
  if (error) {
    throw error;
  }

  console.log(`Server listening at port: ${port}`);
});
