import "./App.css";
import { useState, useEffect } from "react";
import User from "./components/User";

function App() {
  const [users, setUsers] = useState([
    //{ name: "Maya", email: "maya@example.com" },
  ]);
  console.log(users);

  useEffect(() => {
    //Fetch data from API
    async function fetchUsers() {
      const response = await fetch(
        "https://raw.githubusercontent.com/cederdorff/race/master/data/users.json",
      );
      const data = await response.json();
      setUsers(data);
    }
    fetchUsers();
  }, []);

  return (
    <main className="app">
      <h1>My First React App</h1>

      <section className="grid">
        {users.map((user) => (
          <User
            key={user.email}
            name={user.name}
            email={user.email}
            image={user.image}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
