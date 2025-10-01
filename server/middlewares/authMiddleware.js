import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const requireAuth = async (req, res, next) => {
    try {
        const header = req.headers.authorization;
        if (!header) return res.status(401).json({ msg: "No token provided" });

        const token = header.split(" ")[1];
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(payload.id).select("-passwordHash");
        if (!user) return res.status(401).json({ msg: "Invalid token user" });

        req.user = user;
        next();
    } catch (err) {
        return res
            .status(401)
            .json({ msg: "Unauthorized", error: err.message });
    }
};

export const requireRole = (role) => (req, res, next) => {
    if (!req.user) return res.status(401).json({ msg: "Unauthorized" });
    if (req.user.role !== role)
        return res.status(403).json({ msg: "Forbidden" });
    next();
};
