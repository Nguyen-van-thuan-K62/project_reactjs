import api from "./api";

export interface AuthResponse {
  id: number;
  username?: string;
  token?: string;
}

export async function loginWithDummyJson(email: string, password: string): Promise<AuthResponse> {
  const username = email.split("@")[0];
  const res = await api.post("/auth/login", { username, password });
  return res.data as AuthResponse;
}

export async function loginHardcoded(email: string, password: string): Promise<AuthResponse> {
  if (email === "test@example.com" && password.length >= 6) {
    return { id: 1, username: "test", token: "local-token-123" };
  }
  throw new Error("Invalid credentials (hardcoded). Try test@example.com + any 6+ chars.");
}
