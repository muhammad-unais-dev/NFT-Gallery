import { motion } from "framer-motion";

export default function NFTCard({ nft, onClick, liked, onLike }) {
  return (
    <motion.div
      className="card"
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
    >
      <img src={nft.image} />

      <div className="card-body">
        <h3>{nft.name}</h3>
        <p>{nft.artist}</p>

        <div className="row">
          <span>{nft.price} ETH</span>

          <button
            className={liked ? "liked" : ""}
            onClick={(e) => {
              e.stopPropagation();
              onLike();
            }}
          >
            ♥
          </button>
        </div>
      </div>
    </motion.div>
  );
}