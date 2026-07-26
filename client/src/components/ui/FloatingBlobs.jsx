import { motion } from "framer-motion";

function FloatingBlobs() {
  const blobs = [
    "left-[-6rem] top-8 h-72 w-72 bg-cyan-400/18",
    "right-[-4rem] top-24 h-80 w-80 bg-rose-400/16",
    "bottom-[-9rem] left-1/3 h-96 w-96 bg-emerald-400/12",
  ];

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((blob, index) => (
        <motion.div
          key={blob}
          animate={{
            x: index % 2 === 0 ? [0, 24, -8, 0] : [0, -18, 18, 0],
            y: index % 2 === 0 ? [0, -18, 16, 0] : [0, 22, -10, 0],
            scale: [1, 1.08, 0.98, 1],
          }}
          transition={{ duration: 12 + index * 2, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute rounded-full blur-3xl ${blob}`}
        />
      ))}
    </div>
  );
}

export default FloatingBlobs;
