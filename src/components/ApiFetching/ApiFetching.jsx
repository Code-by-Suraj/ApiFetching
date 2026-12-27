import { useEffect, useState } from "react";
import UserCard from "./UserCard";

export default function ApiFetching() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function fetchUsers() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", 
          { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
        setError("");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      }
    }
    fetchUsers();
    return () => controller.abort();
  }, []);

  const filtered = users.filter(user => user.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <h2>API Data Fetching</h2>
      <input placeholder="Search users by name" value={search} 
      onChange={e => setSearch(e.target.value)} />
      {error && <p className="error">{error}</p>}
      {!error && filtered.length === 0 && <p>No users available.</p>}
      {filtered.map(user => <UserCard key={user.id} user={user} />)}
    </div>
  );
}