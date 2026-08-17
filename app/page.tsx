import Header from "./components/layouts/Header";
import Hero from "./components/sections/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative z-1">
        <Hero />
      </main>
    </>    
  );
}
