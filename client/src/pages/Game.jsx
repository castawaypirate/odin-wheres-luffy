import { useState, useLayoutEffect, useRef } from "react";
import wanoMap from "../assets/wano-map.jpeg";
import styles from "./Game.module.css";

const targets = {
  Luffy: { x: 0.52, y: 0.16 },
  Jimbe: { x: 0.56, y: 0.36 },
  Aokiji: { x: 0.79, y: 0.88 },
};

export default function Game() {
  const [open, setOpen] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const [normalizedCoordinates, setNormalizedCoordinates] = useState(null);
  const containerRef = useRef(null);
  const [circleSize, setCircleSize] = useState(null);
  const [clientSize, setClientSize] = useState(null);
  const [found, setFound] = useState([]);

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
    for (let [key, value] of Object.entries(targets)) {
      if (
        value.x >= circleTopLeft.x &&
        value.x <= circleBottomRight.x &&
        value.y >= circleTopLeft.y &&
        value.y <= circleBottomRight.y
      ) {
        if (key === choice && !found.includes(choice)) {
          setFound((prev) => [...prev, choice]);
          bullseye = true;
        }
      }
    }
    if (!bullseye) {
      window.alert("Missed! Look a little closer.");
    }
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.timer}>timer</div>
      <div className={styles.imageContainer}>
        {open && (
          <Dropdown
            onSelect={handleSelection}
            coordinates={coordinates}
            found={found}
          />
        )}
        {open && <Circle onSelect={setCircleSize} coordinates={coordinates} />}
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

function Dropdown({ onSelect, coordinates, found }) {
  const dropdownRef = useRef(null);
  const [size, setSize] = useState(null);

  useLayoutEffect(() => {
    const circle = dropdownRef.current.getBoundingClientRect();
    setSize({ width: circle.width, height: circle.height });
  }, []);

  const array = ["Luffy", "Jimbe", "Aokiji"];

  return (
    <div
      ref={dropdownRef}
      style={{
        left: `${coordinates.x + size?.width / 3}px`,
        top: `${coordinates.y + size?.height / 5}px`,
      }}
      className={styles.dropdown}
    >
      {array.map((x) => (
        <button
          disabled={found.includes(x)}
          onClick={() => onSelect(x)}
          key={x}
          value={x}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
