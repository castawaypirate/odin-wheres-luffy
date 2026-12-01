import { Outlet } from "react-router";
import NavBar from "./components/NavBar";

import styles from "./App.module.css";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default App;
