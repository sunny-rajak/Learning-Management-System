import Course from "../models/Course.js";
import Module from "../models/Module.js";
import Enrollment from "../models/Enrollment.js";

export const getInstructorCourses = async (req, res) => {
    try {
        const courses = await Course.aggregate([
            {
                $match: { instructor: req.user._id },
            },
            {
                $lookup: {
                    from: "enrollments", // The collection to join with
                    localField: "_id", // Field from the courses collection
                    foreignField: "course", // Field from the enrollments collection
                    as: "enrollmentData", // The array to put the matched enrollments in
                },
            },
            {
                $addFields: {
                    enrollmentCount: { $size: "$enrollmentData" },
                },
            },
            {
                $project: {
                    enrollmentData: 0,
                },
            },
        ]);

        res.json(courses);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

export const getAllCourses = async (req, res) => {
    const courses = await Course.find()
        .populate("instructor", "name")
        .populate("modules");
    res.json(courses);
};

export const getCourseById = async (req, res) => {
    const course = await Course.findById(req.params.id)
        .populate("instructor", "name")
        .populate("modules");
    if (!course) return res.status(404).json({ msg: "Course not found" });
    res.json(course);
};

export const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, thumbnail, modules } = req.body;

        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).json({ msg: "Course not found" });
        }
        if (course.instructor.toString() !== req.user._id.toString()) {
            return res
                .status(403)
                .json({ msg: "User not authorized to update this course" });
        }

        const updatedModuleIds = [];
        if (modules && Array.isArray(modules)) {
            for (const moduleData of modules) {
                if (moduleData._id) {
                    await Module.findByIdAndUpdate(moduleData._id, {
                        title: moduleData.title,
                        lessons: moduleData.lessons,
                    });
                    updatedModuleIds.push(moduleData._id);
                } else {
                    const newModule = await Module.create({
                        title: moduleData.title,
                        lessons: moduleData.lessons,
                    });
                    updatedModuleIds.push(newModule._id);
                }
            }
        }

        course.title = title;
        course.description = description;
        course.thumbnail = thumbnail;
        course.modules = updatedModuleIds;
        await course.save();

        const populatedCourse = await Course.findById(id).populate("modules");
        res.json(populatedCourse);
    } catch (err) {
        console.error("--- UPDATE COURSE ERROR ---", err);
        res.status(500).json({ msg: "Server error during update." });
    }
};

export const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({ msg: "Course not found" });
        }

        if (course.instructor.toString() !== req.user._id.toString()) {
            return res
                .status(403)
                .json({ msg: "User not authorized to delete this course" });
        }

        await Course.findByIdAndDelete(id);

        res.json({ msg: "Course deleted successfully" });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

export const createCourse = async (req, res) => {
    try {
        const { title, description, thumbnail, modules } = req.body;
        const createdModules = [];
        if (Array.isArray(modules) && modules.length) {
            for (const m of modules) {
                const mod = await Module.create({
                    title: m.title,
                    lessons: m.lessons || [],
                });
                createdModules.push(mod._id);
            }
        }
        const course = await Course.create({
            title,
            description,
            thumbnail,
            instructor: req.user._id,
            modules: createdModules,
        });
        const populated = await Course.findById(course._id).populate("modules");
        res.status(201).json(populated);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

export const getCourseEnrollments = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({ msg: "Course not found" });
        }

        if (course.instructor.toString() !== req.user._id.toString()) {
            return res
                .status(403)
                .json({ msg: "User not authorized to view enrollments" });
        }

        const enrollments = await Enrollment.find({ course: id }).populate(
            "student",
            "name email"
        );

        res.json(enrollments);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};
