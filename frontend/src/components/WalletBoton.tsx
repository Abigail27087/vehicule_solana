interface WalletButtonProps {
  onClick?: () => void;
}

const WalletButton: React.FC<WalletButtonProps> = ({ onClick }) => {
  return (
    <button onClick={onClick}>
      Conectar Wallet
    </button>
  );
};

export default WalletButton;