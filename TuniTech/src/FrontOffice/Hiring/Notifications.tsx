import { api, type Notice } from "@/services/api";
import { Button } from "@/components/ui/button";
import { card, dateTime, Empty, Page, useApi } from "./parts";

export default function Notifications() {
  const { data, error, reload } = useApi<{ unread: number; items: Notice[] }>("/Notifications");
  return (
    <Page title="Notifications" intro="News about your applications and interviews." error={error} loading={!data}>
      {!!data?.unread && (
        <Button className="mb-4" variant="outline" onClick={() => api.post("/Notifications/read").then(reload)}>
          Mark all as read ({data.unread})
        </Button>
      )}
      {data && !data.items.length && <Empty>Nothing new.</Empty>}
      <ul className="grid gap-2">
        {data?.items.map((n) => (
          <li key={n.id} className={`${card} ${n.read ? "" : "border-l-4 border-l-blue-600"}`}>
            <p className={n.read ? "" : "font-semibold"}>{n.message}{!n.read && <span className="sr-only"> (unread)</span>}</p>
            <p className="text-sm text-gray-500">{dateTime(n.at)}</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
