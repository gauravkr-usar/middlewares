// middleware to check if admin is authorized
const adminAuth = (req, res, next) => {
    const token = "xyzabc";   // hardcoded for testing
    const isAdminAuthorised = token === "xyzabc";

    if (!isAdminAuthorised) {
        return res.status(403).send("Admin not authorised");
    }
    next();
};

module.exports = { adminAuth };
