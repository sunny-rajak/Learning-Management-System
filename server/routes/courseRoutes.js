import express from "express";
import {
    getAllCourses,
    getCourseById,
    getInstructorCourses,
    updateCourse,
    deleteCourse,
    getCourseEnrollments,
} from "../controllers/courseController.js";
import { requireAuth, requireRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get(
    "/instructor/my-courses",
    requireAuth,
    requireRole("instructor"),
    getInstructorCourses
);

router.get(
    "/:id/enrollments",
    requireAuth,
    requireRole("instructor"),
    getCourseEnrollments
);

router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.put("/:id", requireAuth, requireRole("instructor"), updateCourse);
router.delete("/:id", requireAuth, requireRole("instructor"), deleteCourse);

export default router;
