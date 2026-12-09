
import type { Request, Response, NextFunction } from "express";
import { prisma } from "../db.js";

export async function requireProperty(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: res.locals.userId as string },
      select: { propertyId: true },
    });

    if (!user) {
      res.status(403).json({
        message: "User profile not found",
      });
      return;
    }

    res.locals.propertyId = user.propertyId;

    next();
  } catch (error) {
    console.error("Failed to load user property:", error);

    res.status(500).json({
      message: "Failed to load user property",
    });
  }
}
