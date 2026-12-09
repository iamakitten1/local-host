
import { Router } from "express";
import { prisma } from "../db.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

// GET — Current user profile
router.get("/me", requireAuth, async (_req, res) => {
  try {
    const userId = res.locals.userId as string;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        property: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "User profile not found",
      });
    }

    return res.json(user);
  } catch (error) {
    console.error("Failed to fetch user:", error);

    return res.status(500).json({
      message: "Failed to fetch user",
    });
  }
});

// POST — Create user profile and property
router.post("/onboard", requireAuth, async (req, res) => {
  try {
    const { name, propertyName } = req.body ?? {};

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof propertyName !== "string" ||
      !propertyName.trim()
    ) {
      return res.status(400).json({
        message: "Name and property name are required",
      });
    }

    const userId = res.locals.userId as string;
    const email = res.locals.userEmail as string | undefined;

    if (!email) {
      return res.status(403).json({
        message: "Verified email is required",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already registered",
      });
    }

    const user = await prisma.$transaction(async (tx) => {
      const property = await tx.property.create({
        data: {
          name: propertyName.trim(),
        },
      });

      return tx.user.create({
        data: {
          id: userId,
          email,
          name: name.trim(),
          role: "OWNER",
          propertyId: property.id,
        },
        include: {
          property: true,
        },
      });
    });

    return res.status(201).json(user);
  } catch (error) {
    console.error("Failed to complete registration:", error);

    return res.status(500).json({
      message: "Failed to complete registration",
    });
  }
});

export default router;
