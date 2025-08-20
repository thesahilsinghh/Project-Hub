export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        try {

            if (!allowedRoles.includes(req.user.role)) {
                return res.status(403).json({ message: "Forbidden: Access denied" });
            }

            next();
        } catch (err) {
            res.status(500).json({ message: "Server error", error: err.message });
        }
    };
};
