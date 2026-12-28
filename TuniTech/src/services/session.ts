import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { API_URL } from "./config";

// Sign out and refresh live here, not in authServices: the request interceptor needs them,
// and authServices needs the interceptor, which would be a circular import.
export async function logout() {
  await axios.get(`${API_URL}/Auth/logout`, { withCredentials: true });
  localStorage.removeItem("token");
  window.location.href = "/home";
}

export async function refreshToken(): Promise<string | null> {
  try {
    const { data } = await axios.get<{ token?: string }>(`${API_URL}/Auth/refreshToken`, { withCredentials: true });
    if (!data.token) await logout();
    return data.token ?? null;
  } catch (error) {
    console.error("Unable to refresh token:", error);
    await logout();
    return null;
  }
}

/** Who is signed in, read each time: the answer changes on sign in and sign out. */
export function session() {
  const token = localStorage.getItem("token");
  if (!token) return { signedIn: false, admin: false };
  try {
    return { signedIn: true, admin: jwtDecode<{ role?: string }>(token).role === "Admin" };
  } catch {
    return { signedIn: false, admin: false };
  }
}
