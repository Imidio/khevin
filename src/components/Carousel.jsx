import { useState } from "react";

const images = [
  "/khevin/images/1.jpg",
  "/khevin/images/2.jpg",
  "/khevin/images/3.jpg",
  "/khevin/images/4.jpg",
  "/khevin/images/5.jpg",
  "/khevin/images/6.jpg",
  "/khevin/images/7.jpg",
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
