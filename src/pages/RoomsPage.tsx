
import { useEffect, useState } from "react";
import { BedDouble, Plus } from "lucide-react";

import RoomCard from "../features/rooms/components/RoomCard";
import AddRoomModal from "../features/rooms/components/AddRoomModal";
import EditRoomModal from "../features/rooms/components/EditRoomModal";

import { roomsApi } from "../features/rooms/api/rooms.api";
import type { Bed, Room } from "../types/room";

const RoomsPage = () => {
  const [roomList, setRoomList] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAddRoomOpen, setIsAddRoomOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRooms() {
      try {
        const rooms = await roomsApi.getAll();

        if (active) {
          setRoomList(rooms);
        }
      } catch {
        if (active) {
          setError("Failed to load rooms.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadRooms();

    return () => {
      active = false;
    };
  }, []);

  const handleAddRoom = async (
    name: string,
    capacity: number,
    availableBeds: Bed[],
  ) => {
    try {
      setError("");

      const newRoom = await roomsApi.create({
        name,
        capacity,
        availableBeds,
      });

      setRoomList((current) => [...current, newRoom]);
      setIsAddRoomOpen(false);
    } catch {
      setError("Failed to add room.");
      throw new Error("Failed to add room.");
    }
  };

  const handleDeleteRoom = async (roomId: string) => {
    try {
      setError("");

      await roomsApi.delete(roomId);

      setRoomList((current) =>
        current.filter((room) => room.id !== roomId),
      );
    } catch {
      setError("Failed to delete room.");
    }
  };

  const handleEditRoom = (room: Room) => {
    setEditingRoom(room);
  };

  const handleSaveRoom = async (
    roomId: string,
    name: string,
    capacity: number,
  ) => {
    try {
      setError("");

      const updatedRoom = await roomsApi.update(roomId, {
        name,
        capacity,
      });

      setRoomList((current) =>
        current.map((room) =>
          room.id === roomId ? updatedRoom : room,
        ),
      );

      setEditingRoom(null);
    } catch {
      setError("Failed to update room.");
      throw new Error("Failed to update room.");
    }
  };

  return (
    <div className="min-w-0">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-widest text-[#5b7e72]">
            Property
          </p>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
            Rooms
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage rooms, capacity and bed configurations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddRoomOpen(true)}
          className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3f6f60] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#345f52] sm:w-auto"
        >
          <Plus size={17} strokeWidth={2} aria-hidden="true" />
          Add Room
        </button>
      </div>

      <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#e7e5df] bg-white px-4 py-3 shadow-sm">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#edf3ef] text-[#3f6f60]">
          <BedDouble size={18} strokeWidth={1.9} aria-hidden="true" />
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-900">
            {roomList.length} {roomList.length === 1 ? "room" : "rooms"}
          </p>

          <p className="text-xs text-gray-500">
            Current property configuration
          </p>
        </div>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="text-sm text-gray-500">Loading rooms...</p>
      ) : roomList.length === 0 ? (
        <p className="text-sm text-gray-500">
          No rooms found. Add your first room.
        </p>
      ) : (
        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {roomList.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onDelete={handleDeleteRoom}
              onEdit={handleEditRoom}
            />
          ))}
        </div>
      )}

      {isAddRoomOpen && (
        <AddRoomModal
          onClose={() => setIsAddRoomOpen(false)}
          onAddRoom={handleAddRoom}
        />
      )}

      {editingRoom && (
        <EditRoomModal
          room={editingRoom}
          onClose={() => setEditingRoom(null)}
          onSave={handleSaveRoom}
        />
      )}
    </div>
  );
};

export default RoomsPage;
