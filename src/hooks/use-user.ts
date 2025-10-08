import { useEffect, useState } from "react";

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function useUser() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:3000/v1/api/users/me", {
          method: "GET",
          credentials: "include", // send cookie automatically
        });

        if (!res.ok) {
          if (res.status === 401) throw new Error("Unauthorized");
          throw new Error(`Error ${res.status}`);
        }

        const data: UserData = await res.json();
        setUser(data);
      } catch (err: any) {
        console.error("Failed to fetch user:", err);
        setError(err.message || "Failed to fetch user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return { user, loading, error, setUser };
}
