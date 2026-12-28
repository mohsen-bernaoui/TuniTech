import axios from "axios";
import { API_URL } from "./config";
import setupInterceptors from "./setupInterceptors";

export const api = axios.create({ baseURL: API_URL, withCredentials: true });
setupInterceptors(api, []);

export type Stage = "in review" | "interview" | "hired" | "rejected";
export type MyApplication = {
  jobId: string; title: string; location?: string; type?: string; status: Stage;
  interview: { at: string; mode: string; notes?: string } | null;
};
export type Application = { jobId: string; jobTitle: string; candidateId: string; name: string; email: string; status: Stage };
export type CandidateRecord = {
  _id: string;
  userId?: { firstName?: string; lastName?: string; email?: string; phone?: string; address?: string };
  workExperience: unknown[];
  applications: { jobId: string; title: string; status: Stage }[];
};
export type Interview = { id: string; at: string; mode: string; notes?: string; jobTitle: string; name: string; email: string };
export type Notice = { id: string; message: string; read: boolean; at: string };

/** The message the API sent, or a plain fallback. */
export const problem = (error: unknown) => {
  // The older services throw the response body itself rather than the axios error.
  const body = axios.isAxiosError(error) ? error.response?.data : error instanceof Error ? undefined : error;
  return (body as { message?: string } | undefined)?.message || "Something went wrong. Try again.";
};
