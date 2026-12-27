import { jwtDecode } from "jwt-decode";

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
