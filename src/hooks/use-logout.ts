import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "./use-user"; // ✅ adjust the path if needed

export function useLogout() {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const logout = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:3000/v1/api/auth/logout", {
        method: "POST",
        credentials: "include", // ✅ send cookies
      });

      if (!res.ok) {
        throw new Error(`Logout failed: ${res.status}`);
      }

      // ✅ Backend clears token cookie
      setUser(null); // clear local state

      // ✅ Redirect user to login page
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }, [setUser, navigate]);

  return { logout };
}
