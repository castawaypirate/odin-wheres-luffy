import { useContext } from "react";
import { useNavigate } from "react-router";

import { PlayerContext } from "../contexts/PlayerContext";

export default function Home() {
  const [player, setPlayer] = useContext(PlayerContext);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/game");
  };

  const handleChange = (e) => {
    setPlayer(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        name="playername"
        value={player}
        onChange={handleChange}
      />
      <div>
        if you press play game timer will start once the page is loaded so be
        aware
      </div>
      <button onClick={handleClick} type="button">
        Play Game
      </button>
    </div>
  );
}
