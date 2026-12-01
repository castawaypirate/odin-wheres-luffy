import wanoMap from "../assets/wano-map.jpeg";
import styles from "./Game.module.css";

export default function Game() {
  const handleImgClick = (e) => {
    const img = e.target.getBoundingClientRect();
    console.log(e);
    // console.log(img.top);
    // console.log(img.left);
    // console.log(img.right);
    // console.log(img.bottom);
  };

  return (
    <div className={styles.container}>
      <div className={styles.timer}>timer</div>
      <div className={styles.imageContainer}>
        <img onClick={handleImgClick} src={wanoMap} alt="Wano map" />
      </div>
    </div>
  );
}
