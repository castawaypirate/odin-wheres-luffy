import { useNavigate } from "react-router";

import styles from "./Home.module.css";

export default function Home() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/game");
  };

  return (
    <div>
      <button onClick={handleClick} type="button">
        Play Game
      </button>
    </div>
  );
}
