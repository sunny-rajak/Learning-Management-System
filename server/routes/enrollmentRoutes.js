import express from "express";
import { requireAuth, requireRole } from "../middlewares/authMiddleware.js";
import {
    enrollCourse,
    unenrollCourse,
    getUserEnrollments,
    markLessonComplete,
} from "../controllers/enrollmentController.js";

const router = express.Router();

router.post("/courses/:id/enroll", requireAuth, enrollCourse);
router.post("/courses/:id/unenroll", requireAuth, unenrollCourse);
router.get("/my-enrollments", requireAuth, getUserEnrollments);
router.post("/courses/:id/complete", requireAuth, markLessonComplete);

export default router;
