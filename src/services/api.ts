import { User } from "@/types";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const USERS_KEY = "users";

export const userService = {
  getUsers: (signal: AbortSignal): Promise<User[]> =>
    fetch(`${BASE_URL}/users`, { signal }).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      return res.json();
    }),
};
