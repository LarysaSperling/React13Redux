import React from "react";
import Filter from "./components/filter";
import UserList from "./components/userList";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>User List</h1>

      <Filter />
      <UserList />
    </div>
  );
};

export default App;
