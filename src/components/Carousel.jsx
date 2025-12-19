import { useState } from "react";

const images = [
  "/images/foto1.jpg",
  "/images/foto2.jpg",
  "/images/foto3.jpg"
];

export default function Carousel() {
  const [index, setIndex] = useState(0);

  function next() {
    setIndex((index + 1) % images.length);
  }

  function prev() {
    setIndex((index - 1 + images.length) % images.length);
  }

  return (
    <div className="carousel">
      <button onClick={prev}>◀</button>
      <img src={images[index]} alt="memorias" />
      <button onClick={next}>▶</button>
    </div>
  );
}
