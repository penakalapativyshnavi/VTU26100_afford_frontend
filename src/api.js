import axios from "axios";

const TOKEN =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2dHUyNjEwMEB2ZWx0ZWNoLmVkdS5pbiIsImV4cCI6MTc4MTY4MDU1MiwiaWF0IjoxNzgxNjc5NjUyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMWIyODBhMjctODNmYi00NGIwLWExNDQtYTcwNDU0ZjA5OWRjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicGVuYWthbGFwYXRpdnlobmF2aSIsInN1YiI6ImZkZTBlNDVmLWY1N2EtNDE2ZC1iMDk2LTExNGU3MDVjM2FlNiJ9LCJlbWFpbCI6InZ0dTI2MTAwQHZlbHRlY2guZWR1LmluIiwibmFtZSI6InBlbmFrYWxhcGF0aXZ5aG5hdmkiLCJyb2xsTm8iOiJ2dHUyNjEwMCIsImFjY2Vzc0NvZGUiOiJqdUZwaHYiLCJjbGllbnRJRCI6ImZkZTBlNDVmLWY1N2EtNDE2ZC1iMDk2LTExNGU3MDVjM2FlNiIsImNsaWVudFNlY3JldCI6IlRheWZwUFhBR21tWEtTU04ifQ.Z2EA8GMLftYq8hYFVqRy5xYral7NS-OZBcPQIqYb1nA";

export async function getNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log(response.data);
return response.data.notifications;
  } catch (error) {
    console.log(error);
    return [];
  }
}