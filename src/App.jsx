import { useState } from "react";

import "./App.css";
import { Route, Routes } from "react-router-dom";
import Login from "./login";
import Home from "./Home";
import Layout from "./components/Layout";
import Register from "./Register";
import Check from "./components/Check";
import UsersList from "./UsersList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="login"
          element={
            <Check>
              <Login />
            </Check>
          }
        />
        <Route
          path="register"
          element={
            <Check>
              <Register />
            </Check>
          }
        />
        <Route path="userlist" element={<UsersList/>}/>
      </Route>
    </Routes>
  );
}

export default App;
