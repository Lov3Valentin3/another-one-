import SnowAnimation from "../components/SnowAnimation";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <SnowAnimation />
      <div className="z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold">North Pole Pen Pals</h1>
        <p className="mt-4 text-lg text-gray-700">A magical pen-pal app for kids — minimal scaffold to get started.</p>
        <div className="mt-6">
          <a href="#" className="christmas-button">Start the magic ✨</a>
        </div>
      </div>
    </main>
  );
}
