import { Router } from "express";
import prisma from "../prismaClient";

const router = Router();

// GET /api/courses
router.get("/", async (req, res) => {
  try {
    const courses = await prisma.course.findMany();
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch courses" });
  }
});

export default router;
