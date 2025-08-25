// middleware to check if user is authorized
const userAuth = (req, res, next) => {
    const token = "user123";   // hardcoded for testing
    const isUserAuthorised = token === "user123";

    if (!isUserAuthorised) {
        return res.status(403).send("User not authorised");
    }
    next();
};

module.exports = { userAuth };
