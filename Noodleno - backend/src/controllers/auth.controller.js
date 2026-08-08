import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";
import { sendError, sendSuccess } from "../utils/response.js";

// ---------- Generate Tokens ---------

const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRES },
  );
};

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES,
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return sendError(res, "Name, email and password are required", 400);
    }
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { phone }],
      },
    });

    if (existingUser) {
      return sendError(
        res,
        "User with this email or phone already exists",
        400,
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
      },
    });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt,
      },
    });

    return sendSuccess(
      res,
      {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      "Registered successfully",
      201,
    );
  } catch (err) {
    console.error(err);
    return sendError(res, "Registration failed", 500);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, "Email and password are required", 400);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return sendError(res, "User not found", 404);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return sendError(res, "Invalid credentials", 401);
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt,
      },
    });

    return sendSuccess(
      res,
      {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      "Logged in successfully",
      200,
    );
  } catch (err) {
    console.error(err);
    return sendError(res, "Login failed", 500);
  }
};

// ---------- Refresh Token ---------

export const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return sendError(res, "Refresh token is required", 400);
    }
    const stored = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });

    if (!stored || stored.expiresAt < new Date()) {
      return sendError(res, "Invalid refresh token", 400);
    }

    const accessToken = generateAccessToken(stored.user);

    return sendSuccess(res, { accessToken }, "Access token refreshed", 200);
  } catch (err) {
    console.error(err);
    return sendError(res, "Refresh token failed", 500);
  }
};

// ---------- Logout ---------

export const logout = async (req, res) =>{
    try{
        const { refreshToken } = req.body;
        if(!refreshToken){
            return sendError(res, "Refresh token is required", 400);
        }

        await prisma.refreshToken.deleteMany({
            where: { token: refreshToken }
        })

        return sendSuccess(res, {}, "Logged out successfully", 200);
    }catch(err){
        console.error(err);
        return sendError(res, "Logout failed", 500);
    }
};

// ---------- Get Me ---------

export const getMe = async (req, res) => { 
    try{
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                email: true,
                name: true,
                phone: true,
                role: true,
                createdAt: true,

            }
        })

        return sendSuccess(res, { user }, "User fetched successfully", 200);
    }catch(err){
        console.error(err);
        return sendError(res, "Failed to fetch user", 500);
    }
}
