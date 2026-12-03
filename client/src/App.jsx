import { Outlet } from "react-router";
import NavBar from "./components/NavBar";
import { PlayerProvider } from "./contexts/PlayerContext";

function App() {
  return (
    <PlayerProvider>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </PlayerProvider>
  );
}

export default App;
