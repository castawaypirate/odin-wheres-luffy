import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [player, setPlayer] = useState("");

  return <PlayerContext value={[player, setPlayer]}>{children}</PlayerContext>;
};
