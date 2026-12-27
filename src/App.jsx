import ApiFetching from "./components/ApiFetching/ApiFetching";
import "./App.css";

export default function App() {
  return (
    <>
      <header className="app-header">
        <h1>API Data Fetching</h1>
        <p>Fetch and search users from JSONPlaceholder API</p>
      </header>
      <main className="page">
        <ApiFetching />
      </main>
    </>
  );
}
