import { useEffect, useState } from "react";
import { getNotifications } from "./api";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await getNotifications();
      setNotifications(data);
    }

    loadData();
  }, []);

  return (
    <div>
      <h1>All Notifications</h1>

      {notifications.map((item) => (
        <div
          key={item.ID}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{item.Type}</h3>
          <p>{item.Message}</p>
          <p>{item.Timestamp}</p>
        </div>
      ))}
    </div>
  );
}

export default AllNotifications;