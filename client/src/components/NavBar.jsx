import { NavLink } from "react-router";

import styles from "./NavBar.module.css";

export default function NavBar() {
  return (
    <nav>
      <div>
        <div>
          <NavLink to="/">Home</NavLink>
        </div>
        <div>
          <NavLink to="/leaderboard">Leaderboard</NavLink>
        </div>
      </div>
    </nav>
  );
}
