import { Link, Outlet } from "react-router";

import { LazyIcon } from "../components/LazyIcon";
import { useState } from "react";

import classes from "./layout.module.css";

export default function Layout() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ border: "1px solid blue" }}>
      <h1>Layout</h1>
      <nav className={classes.flex}>
        <Link to="/company/books">Books</Link>
        <Link to="/company/publishers">Publishers</Link>
      </nav>
      <div>
        <button onClick={() => setShow(!show)}>Show Icon</button>
        <LazyIcon show={show} />
      </div>
      <div style={{ border: "1px solid red" }}>
        <Outlet />
      </div>
    </div>
  );
}
