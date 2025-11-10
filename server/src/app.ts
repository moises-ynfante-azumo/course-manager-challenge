import express from "express";
import cors from "cors";
import coursesRouter from "./routes/courses";
import enrollmentsRouter from "./routes/enrollments";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/courses", coursesRouter);
app.use("/api/enroll", enrollmentsRouter);

app.get("/", (req, res) => res.json({ ok: true }));

export default app;
