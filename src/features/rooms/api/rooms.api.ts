
import type { Bed, Room } from "../../../types/room";
import { authApi } from "../../auth/api/auth.api";

const API_URL = "http://localhost:3000/api/rooms";

type CreateRoomData = {
  name: string;
  capacity: number;
  availableBeds: Bed[];
};

type UpdateRoomData = {
  name: string;
  capacity: number;
};

async function roomRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await authApi.getAccessToken();

  if (!token) {
    throw new Error("Please sign in first.");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Room request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const roomsApi = {
  getAll() {
    return roomRequest<Room[]>("/");
  },

  create(data: CreateRoomData) {
    return roomRequest<Room>("/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update(id: string, data: UpdateRoomData) {
    return roomRequest<Room>(`/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  delete(id: string) {
    return roomRequest<void>(`/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },
};
