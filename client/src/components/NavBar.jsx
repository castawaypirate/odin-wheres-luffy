import { useContext } from "react";
import { NavLink } from "react-router";

import { PlayerContext } from "../contexts/PlayerContext";

export default function NavBar() {
  const [player] = useContext(PlayerContext);
  return (
    <nav>
      <div>
        <div>
          <NavLink to="/">Home</NavLink>
        </div>
        <div>
          {player && <div>{player}</div>}
          <NavLink to="/leaderboard">Leaderboard</NavLink>
        </div>
      </div>
    </nav>
  );
}
