import React from "react";
import Login from "./Login";
import Register from "./Register";

function App() {
  return (
    <div>
      <h1>Auth App</h1>
      <Register />
      <hr />
      <Login />
    </div>
  );
}

export default App;