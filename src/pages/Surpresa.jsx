import Carousel from "../components/Carousel";

export default function Surprise() {
  return (
    <div className="surprise">
      <h1>💞 Feliz aniversário Amor da minha vida! 💞</h1>

      <Carousel />

      <audio controls autoPlay loop>
        <source src="/khevin/audio/1.mp3" type="audio/mpeg" />
      </audio>

      <p>
        Cada foto, cada música, é um pedacinho da nossa história 💖
      </p>
    </div>
  );
}
