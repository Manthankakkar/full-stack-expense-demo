const jwt=require("jsonwebtoken")
const JWT_SECRET="secret_key"

module.exports=(req,res,next)=>{
    const authheaders=req.headers.authorization;
    if(!authheaders || !authheaders.startsWith("Bearer"))
        { return res.status(401).json({ error: "Unauthorized" })

    }
    const token = authheaders.split(" ")[1]
     try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.existing = decoded; 
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
};
