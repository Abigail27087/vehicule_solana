import WalletButton from "./components/WalletBoton.tsx";

function App() {
  const handleConnect = () => {
    alert("Aquí se conectaría la wallet de Solana");
  };

  return (
    <div className="container">
      <h1>Vehicule Solana Demo</h1>
      <WalletButton onClick={handleConnect} />
    </div>
  );
}

export default App;