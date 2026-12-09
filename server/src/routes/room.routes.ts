
import { Router } from "express";
import { prisma } from "../db.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";
import { requireProperty } from "../middleware/property.middleware.js";

const router = Router();

const editableRoles = ["OWNER", "MANAGER"];

const validBedTypes = [
  "single",
  "double",
  "queen",
  "king",
  "sofa",
  "bunk",
  "baby",
];

function isValidRoom(name: unknown, capacity: unknown) {
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    typeof capacity === "number" &&
    Number.isInteger(capacity) &&
    capacity > 0
  );
}

function isValidBeds(beds: unknown) {
  return (
    Array.isArray(beds) &&
    beds.every(
      (bed) =>
        bed !== null &&
        typeof bed === "object" &&
        validBedTypes.includes(bed.type) &&
        Number.isInteger(bed.quantity) &&
        bed.quantity > 0,
    )
  );
}

// All room routes require authentication and a property.
router.use(requireAuth, requireProperty);

// GET — List rooms
router.get("/", async (_req, res) => {
  try {
    const rooms = await prisma.room.findMany({
      where: { propertyId: res.locals.propertyId },
      orderBy: { name: "asc" },
    });

    res.json(rooms);
  } catch (error) {
    console.error("Failed to fetch rooms:", error);
    res.status(500).json({ message: "Failed to fetch rooms" });
  }
});

// POST — Create room
router.post("/", requireRole(editableRoles), async (req, res) => {
  try {
    const { name, capacity, availableBeds } = req.body ?? {};

    if (!isValidRoom(name, capacity) || !isValidBeds(availableBeds)) {
      return res.status(400).json({ message: "Invalid room data" });
    }

    const room = await prisma.room.create({
      data: {
        name: name.trim(),
        capacity,
        availableBeds,
        propertyId: res.locals.propertyId,
      },
    });

    res.status(201).json(room);
  } catch (error) {
    console.error("Failed to create room:", error);
    res.status(500).json({ message: "Failed to create room" });
  }
});

// PATCH — Update room
router.patch("/:id", requireRole(editableRoles), async (req, res) => {
  try {
    const { name, capacity } = req.body ?? {};
    const id = req.params.id;

    if (!isValidRoom(name, capacity)) {
      return res.status(400).json({ message: "Invalid room data" });
    }

    if (typeof id !== "string") {
      return res.status(400).json({ message: "Invalid room ID" });
    }

    const existingRoom = await prisma.room.findFirst({
      where: { id, propertyId: res.locals.propertyId },
    });

    if (!existingRoom) {
      return res.status(404).json({ message: "Room not found" });
    }

    const room = await prisma.room.update({
      where: { id, propertyId: res.locals.propertyId },
      data: { name: name.trim(), capacity },
    });

    res.json(room);
  } catch (error) {
    console.error("Failed to update room:", error);
    res.status(500).json({ message: "Failed to update room" });
  }
});

// DELETE — Delete room
router.delete("/:id", requireRole(editableRoles), async (req, res) => {
  try {
    const id = req.params.id;

    if (typeof id !== "string") {
      return res.status(400).json({ message: "Invalid room ID" });
    }

    const result = await prisma.room.deleteMany({
      where: { id, propertyId: res.locals.propertyId },
    });

    if (result.count === 0) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.status(204).send();
  } catch (error) {
    console.error("Failed to delete room:", error);
    res.status(500).json({ message: "Failed to delete room" });
  }
});

export default router;
