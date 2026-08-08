import jwt from 'jsonwebtoken'
import { sendError } from '../utils/response.js'

export const protect = (req,res,next) => {
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return sendError(res, "Unauthorized", 401);
    }

    const token = authHeader.split(' ')[1]

    try{
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
        req.user = decoded
        next()
    }catch(err){
        return sendError(res, "Invalid or expired token", 401);
    }
}

export const restrictTo = (...roles) => {
    return (req,res,next) => {
        if(!roles.includes(req.user.role)){
            return sendError(res, "Forbidden: You do not have permission to perform this action", 403);
        }
        next();
    }
}