import { useState } from "react";
import { deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryDelete = async (id) => {
    setError(null);
    try {
      await deleteActivity(token, id);
      await syncActivities(); // refresh list after successful delete
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>
            {activity.name}
            {/* Only show delete if user is logged in */}
            {token && (
              <button onClick={() => tryDelete(activity.id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
