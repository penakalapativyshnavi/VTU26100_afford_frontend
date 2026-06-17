import { useEffect, useState } from "react";
import { getNotifications } from "./api";

function PriorityNotifications() {
  const [topNotifications, setTopNotifications] = useState([]);

  useEffect(() => {
    async function loadData() {
      let data = await getNotifications();

      const weights = {
        Placement: 3,
        Result: 2,
        Event: 1,
      };

      data.sort((a, b) => weights[b.Type] - weights[a.Type]);

      setTopNotifications(data.slice(0, 10));
    }

    loadData();
  }, []);

  return (
    <div>
      <h1>Priority Notifications</h1>

      {topNotifications.map((item) => (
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

export default PriorityNotifications;