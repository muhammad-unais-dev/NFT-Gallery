import { motion } from "framer-motion";

export default function NFTModal({ nft, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={nft.image} />
        <h2>{nft.name}</h2>
        <p>{nft.description}</p>
        <p><b>Artist:</b> {nft.artist}</p>
        <p><b>Price:</b> {nft.price} ETH</p>
        <p><b>Owner:</b> {nft.owner}</p>

        <button onClick={onClose}>Close</button>
      </motion.div>
    </div>
  );
}