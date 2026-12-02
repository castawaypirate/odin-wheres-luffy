import { useState, useLayoutEffect, useRef } from "react";
import wanoMap from "../assets/wano-map.jpeg";
import styles from "./Game.module.css";

export default function Game() {
  const [open, setOpen] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const containerRef = useRef(null);

  const handleImgClick = (e) => {
    setOpen(true);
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

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.timer}>timer</div>
      <div className={styles.imageContainer}>
        {open && <Dropdown coordinates={{ coordinates }} />}
        {open && <Circle coordinates={{ coordinates }} />}
        <img onClick={handleImgClick} src={wanoMap} alt="Wano map" />
      </div>
    </div>
  );
}

function Circle({ coordinates }) {
  const circleRef = useRef(null);
  const [position, setPosition] = useState(null);

  useLayoutEffect(() => {
    const circle = circleRef.current.getBoundingClientRect();
    setPosition({
      left: `${coordinates.coordinates.x - circle.width / 2}px`,
      top: `${coordinates.coordinates.y - circle.height / 2}px`,
    });
  }, [coordinates]);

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

function Dropdown({ coordinates }) {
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
        left: `${coordinates.coordinates.x + size?.width / 3}px`,
        top: `${coordinates.coordinates.y + size?.height / 5}px`,
      }}
      className={styles.dropdown}
    >
      {array.map((x, index) => (
        <button key={index} value={x}>
          {x}
        </button>
      ))}
    </div>
  );
}
