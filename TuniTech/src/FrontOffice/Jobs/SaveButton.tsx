import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/services/api";
import { session } from "@/services/session";
import { Button } from "@/components/ui/button";

/** The jobs this person saved, and a way to save or unsave one. */
export function useSavedJobs() {
  const [saved, setSaved] = useState<string[]>([]);
  const navigate = useNavigate();
  const signedIn = session().signedIn;
  const reload = useCallback(
    () => api.get<{ _id: string }[]>("/Jobs/saved").then((response) => setSaved(response.data.map((job) => job._id))),
    [],
  );
  useEffect(() => {
    if (signedIn) reload().catch(() => {});
  }, [signedIn, reload]);

  const toggle = (id: string) => {
    if (!signedIn) return navigate("/login");
    const change = saved.includes(id) ? api.delete : api.put;
    change(`/Jobs/${id}/save`).then(reload).catch(() => {});
  };
  return { saved, toggle };
}

export function SaveButton({ saved, onClick, className }: { saved: boolean; onClick: () => void; className?: string }) {
  return (
    <Button variant={saved ? "secondary" : "outline"} aria-pressed={saved} className={className} onClick={onClick}>
      {saved ? "Saved" : "Save Job"}
    </Button>
  );
}
