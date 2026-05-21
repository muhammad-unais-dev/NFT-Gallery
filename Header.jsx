import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      className="header"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h1>NFT Gallery Pro</h1>
        <p>Discover rare digital collectibles</p>
      </div>

      <button className="connect-btn">
        Connect Wallet
      </button>
    </motion.header>
  );
}