import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { NavLink } from "react-router";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        console.log(res.data);
        setUsers(res.data);
      })
      .catch((error) => console.error(error.message));
  }, []);

  return (
    <div className="max-w-7xl mx-auto bg-zinc-100 shadow min-h-screen p-6 dark:text-neutral-200 dark:bg-neutral-600">
      <nav className="flex justify-center">
        <ul className="list-none flex gap-10">
          <li>
            <NavLink to="/">Home(User)</NavLink>
          </li>
          <li>
            <NavLink to="/post">Post</NavLink>
          </li>
        </ul>
      </nav>
      <h1 className="text-center text-3xl font-medium mb-5">
        <span className="underline underline-offset-4">Axios</span> is a
        powerful HTTP client that provides a simple and easy-to-use API for
        making HTTP requests.
      </h1>
      <div className="grid grid-cols-3 gap-4">
        {users.map((user) => (
          <div key={user.id} className="border p-2">
            <h2 className="text-3xl">Name: {user.name}</h2>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
