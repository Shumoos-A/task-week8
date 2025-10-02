
export const authorize = (roles) => {
  return (req, res, next) => {
    try {
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Forbidden: Not authorized" });
      }
      next();
    } catch (err) {
      return res.status(500).json({ message: "Server error while checking roles" });
    }
  };
};
