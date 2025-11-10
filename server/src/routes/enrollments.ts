import { Router } from "express";
import prisma from "../prismaClient";

const router = Router();

// POST /api/enroll  { userId, courseId }
router.post("/", async (req, res) => {
  const { userId, courseId } = req.body;
  if (!userId || !courseId)
    return res.status(400).json({ error: "userId and courseId required" });

  try {
    const enrollment = await prisma.enrollment.create({
      data: { userId: Number(userId), courseId: Number(courseId) },
    });
    res.status(201).json(enrollment);
  } catch (err: any) {
    console.error(err);
    if (err.code === "P2002") {
      return res
        .status(409)
        .json({ error: "User already enrolled in this course" });
    }
    res.status(500).json({ error: "Failed to enroll" });
  }
});

// GET /api/enroll/user/:id -> enrolled courses for a user
router.get("/user/:id", async (req, res) => {
  const userId = Number(req.params.id);
  try {
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: { course: true },
    });
    res.json(enrollments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch enrollments" });
  }
});

export default router;
