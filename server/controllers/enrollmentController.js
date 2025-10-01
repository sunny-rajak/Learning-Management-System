import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";

export const enrollCourse = async (req, res) => {
    try {
        const studentId = req.user._id;
        const courseId = req.params.id;

        // prevent duplicate
        const existing = await Enrollment.findOne({
            student: studentId,
            course: courseId,
        });
        if (existing) return res.status(400).json({ msg: "Already enrolled" });

        const enrollment = await Enrollment.create({
            student: studentId,
            course: courseId,
            completedLessons: [],
            progress: 0,
        });
        return res.status(201).json(enrollment);
    } catch (err) {
        return res.status(500).json({ msg: err.message });
    }
};

export const unenrollCourse = async (req, res) => {
    try {
        const studentId = req.user._id;
        const courseId = req.params.id;
        await Enrollment.findOneAndDelete({
            student: studentId,
            course: courseId,
        });
        return res.json({ msg: "Unenrolled" });
    } catch (err) {
        return res.status(500).json({ msg: err.message });
    }
};

export const getUserEnrollments = async (req, res) => {
    try {
        const studentId = req.user._id;
        const enrollments = await Enrollment.find({
            student: studentId,
        }).populate({
            path: "course",
            populate: { path: "instructor", select: "name" },
        });
        return res.json(enrollments);
    } catch (err) {
        return res.status(500).json({ msg: err.message });
    }
};

export const markLessonComplete = async (req, res) => {
    try {
        const studentId = req.user._id;
        const courseId = req.params.id;
        const { lessonText } = req.body;
        const enrollment = await Enrollment.findOne({
            student: studentId,
            course: courseId,
        });
        if (!enrollment) return res.status(404).json({ msg: "Not enrolled" });

        if (!enrollment.completedLessons.includes(lessonText)) {
            enrollment.completedLessons.push(lessonText);
            const course = await Course.findById(courseId).populate("modules");
            let totalLessons = 0;
            course.modules.forEach(
                (m) => (totalLessons += m.lessons?.length || 0)
            );
            const completed = enrollment.completedLessons.length;
            enrollment.progress =
                totalLessons === 0
                    ? 0
                    : Math.round((completed / totalLessons) * 100);
            await enrollment.save();
        }

        return res.json(enrollment);
    } catch (err) {
        return res.status(500).json({ msg: err.message });
    }
};
