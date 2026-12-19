import { useEffect, useState } from "react";
import { deleteNotifications, getNotifications } from "../apis/user";
import { createToast } from "../lib/utils";

function NotificationCard() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const response = await getNotifications();
        setNotifications(response.data?.data || []);
        setError(null);
      } catch (err) {
        setError("Couldn't load notifications.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const handleRemove = async (id) => {
    const previous = notifications;
    setNotifications(previous.filter((notification) => notification._id !== id));
    try {
      await deleteNotifications(id);
    } catch (err) {
      setNotifications(previous);
      createToast("Couldn't clear that notification", "error");
    }
  };

  if (loading) {
    return (
      <div className="mt-4 flex flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-10 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800" />
        ))}
      </div>
    );
  }
  if (error) return <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">{error}</p>;
  if (notifications.length === 0) {
    return <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">You&apos;re all caught up.</p>;
  }

  return (
    <ul className="mt-4 flex flex-col gap-2">
      {notifications.map((notification) => (
        <li
          key={notification._id}
          onDoubleClick={() => handleRemove(notification._id)}
          className="flex items-start justify-between gap-2 rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300"
        >
          <span>{notification.message}</span>
          <button
            type="button"
            onClick={() => handleRemove(notification._id)}
            className="shrink-0 rounded p-0.5 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
            aria-label="Clear notification"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default NotificationCard;
