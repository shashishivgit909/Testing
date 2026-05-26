import jwt from "jsonwebtoken";
export const session = (req, res, next) => {
    try {
        const token = req.headers['authorization'];
        if (!token) {
            res.status(401).json({ message: "Un-authorization access" });
        }
        const decoded = jwt.verify(token, process.env.JWTSECRET);
        if (decoded) {
            req.user = decoded.id;
            next();
        } else {
            res.status(403).json({ message: "Token is expired" })
        }

    } catch (error) {
       res.status(500).json({ message: "Something went wrong" });
    }
}