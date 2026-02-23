import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { FetchData } from "./components/FetchData";
import { UserList } from "./components/UserList";
import { Routes, Route, NavLink } from "react-router";
import { UserAdd } from "./components/UserAdd";
import { UserEdit } from "./components/UserEdit";
import { SimpleValidationEx } from "./components/SimpleValidation";
import { UseActionStateEx } from "./components/UseActionStateEx";
import { UseReducerHookEx } from "./components/UseReducerHookEx";
import { WithoutLazyLoadingEx } from "./components/WithoutLAzyLoadingEx";
import { WithLazyLoading } from "./components/WithLazyLoading";
import { UseApiEx } from "./components/UseAPIEx";

function App() {
  return (
    <>
      {/* <FetchData /> */}
      {/* <UserList /> */}
      {/* <ul className="nav-list">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/add">Add User</NavLink>
        </li>
      </ul>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/add" element={<UserAdd />} />
        <Route path="/edit/:id" element={<UserEdit />} />
      </Routes> */}
      {/* <SimpleValidationEx /> */}
      {/* <UseActionStateEx /> */}
      {/* <UseReducerHookEx /> */}
      {/* <WithoutLazyLoadingEx /> */}
      {/* <WithLazyLoading /> */}

      <UseApiEx />
    </>
  );
}

export default App;
