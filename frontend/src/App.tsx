import SolanaActions from "./components/SolanaActions"; 
import "./styles/global.css";

  export default function App() {
  return (
    <div className="app">
      <Background />

      <Navbar />

      <section className="hero">
        <section className="info">
  <div className="info-box">
    <h2>Built on Solana</h2>
    <p>Fast, scalable and decentralized vehicle ecosystem.</p>
  </div>
</section>
        <h1>
          Vehicule <span>Solana</span>
        </h1>
        <p>Next-gen vehicle token on Solana blockchain</p>
      </section>

      <main className="main">
        <StatsGrid />
      </main>
    </div>
  );
  }   