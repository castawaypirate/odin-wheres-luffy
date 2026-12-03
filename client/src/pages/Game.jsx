import {
  useState,
  useLayoutEffect,
  useRef,
  useEffect,
  useContext,
} from "react";
import { Navigate } from "react-router";
import { PlayerContext } from "../contexts/PlayerContext.jsx";
import useGame from "../hooks/useGame.jsx";

import wanoMap from "../assets/wano-map.jpeg";
import styles from "./Game.module.css";

export default function Game() {
  const [player] = useContext(PlayerContext);
  const { getCharacters } = useGame();
  const [open, setOpen] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const [normalizedCoordinates, setNormalizedCoordinates] = useState(null);
  const containerRef = useRef(null);
  const [circleSize, setCircleSize] = useState(null);
  const [clientSize, setClientSize] = useState(null);
  const [found, setFound] = useState([]);
  const [markers, setMarkers] = useState([]);
  const [targets, setTargets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchCharacters() {
      setLoading(true);
      const res = await getCharacters(signal);
      if (res.aborted) return;
      if (res.ok) {
        setTargets(res.characters);
      } else {
        console.error("Failed to load characters");
      }
      setLoading(false);
    }

    function handleClick(event) {
      if (event.target.tagName !== "IMG") {
        setOpen(false);
      }
    }

    document.addEventListener("click", handleClick);

    fetchCharacters();

    return () => {
      controller.abort();
      document.removeEventListener("click", handleClick);
    };
  }, [getCharacters]);

  const handleImgClick = (e) => {
    setOpen(true);
    setClientSize({
      clientWidth: e.currentTarget.clientWidth,
      clientHeight: e.currentTarget.clientHeight,
    });
    setNormalizedCoordinates({
      x: e.nativeEvent.offsetX / e.currentTarget.clientWidth,
      y: e.nativeEvent.offsetY / e.currentTarget.clientHeight,
    });
    setCoordinates({
      x:
        e.pageX +
        containerRef.current.scrollLeft -
        containerRef.current.offsetLeft,
      y:
        e.pageY +
        containerRef.current.scrollTop -
        containerRef.current.offsetTop,
    });
  };

  const handleSelection = (choice) => {
    const normalizedCircleWidth = circleSize.width / 2 / clientSize.clientWidth;
    const normalizedCircleHeight =
      circleSize.height / 2 / clientSize.clientHeight;

    const circleTopLeft = {
      x: normalizedCoordinates.x - normalizedCircleWidth,
      y: normalizedCoordinates.y - normalizedCircleHeight,
    };

    const circleBottomRight = {
      x: normalizedCoordinates.x + normalizedCircleWidth,
      y: normalizedCoordinates.y + normalizedCircleHeight,
    };

    let bullseye = false;
    for (let character of targets) {
      if (
        character.x >= circleTopLeft.x &&
        character.x <= circleBottomRight.x &&
        character.y >= circleTopLeft.y &&
        character.y <= circleBottomRight.y
      ) {
        if (character.name === choice && !found.includes(choice)) {
          setFound((prev) => [...prev, choice]);
          setMarkers((prev) => [...prev, { ...coordinates }]);
          bullseye = true;
        }
      }
    }
    if (!bullseye) {
      window.alert("Missed! Look a little closer.");
    }
    setOpen(false);
  };

  if (!player) return <Navigate to="/" replace />;

  if (loading) return <></>;

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.timer}>timer</div>
      <div className={styles.imageContainer}>
        {open && found.length < 3 && (
          <Dropdown
            onSelect={handleSelection}
            coordinates={coordinates}
            targets={targets}
            found={found}
          />
        )}
        {open && found.length < 3 && (
          <Circle onSelect={setCircleSize} coordinates={coordinates} />
        )}
        {markers.length > 0 &&
          markers.map((x, index) => (
            <Marker key={`${x.x}-${x.y}-${index}`} coordinates={x}></Marker>
          ))}
        <img onClick={handleImgClick} src={wanoMap} alt="Wano map" />
      </div>
    </div>
  );
}

function Circle({ onSelect, coordinates }) {
  const circleRef = useRef(null);
  const [position, setPosition] = useState(null);

  useLayoutEffect(() => {
    const circle = circleRef.current.getBoundingClientRect();

    let circleLeft = `${coordinates.x - circle.width / 2}px`;
    let circleTop = `${coordinates.y - circle.height / 2}px`;

    onSelect({ width: circle.width, height: circle.height });

    setPosition({
      left: circleLeft,
      top: circleTop,
    });
  }, [coordinates, onSelect]);

  return (
    <div
      ref={circleRef}
      style={{
        left: position?.left,
        top: position?.top,
      }}
      className={styles.circle}
    ></div>
  );
}

function Dropdown({ onSelect, coordinates, targets, found }) {
  const dropdownRef = useRef(null);
  const [size, setSize] = useState(null);

  useLayoutEffect(() => {
    const circle = dropdownRef.current.getBoundingClientRect();
    setSize({ width: circle.width, height: circle.height });
  }, []);

  return (
    <div
      ref={dropdownRef}
      style={{
        left: `${coordinates.x + size?.width / 3}px`,
        top: `${coordinates.y + size?.height / 5}px`,
      }}
      className={styles.dropdown}
    >
      {targets.map((character) => (
        <button
          disabled={found.includes(character.name)}
          onClick={() => onSelect(character.name)}
          key={character.id}
          value={character.name}
        >
          {character.name}
        </button>
      ))}
    </div>
  );
}

function Marker({ coordinates }) {
  const markerRef = useRef(null);
  const [position, setPosition] = useState(null);

  useLayoutEffect(() => {
    const circle = markerRef.current.getBoundingClientRect();

    let circleLeft = `${coordinates.x - circle.width / 2}px`;
    let circleTop = `${coordinates.y - circle.height / 2}px`;

    setPosition({
      left: circleLeft,
      top: circleTop,
    });
  }, [coordinates]);

  return (
    <div
      ref={markerRef}
      style={{
        left: position?.left,
        top: position?.top,
      }}
      className={styles.marker}
    ></div>
  );
}
