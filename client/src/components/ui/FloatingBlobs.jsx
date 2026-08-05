import { motion } from "framer-motion";

function FloatingBlobs() {
  const blobs = [
    "left-[-7rem] top-6 h-[24rem] w-[24rem] bg-indigo-500/14",
    "right-[-5rem] top-20 h-[20rem] w-[20rem] bg-blue-500/10",
    "bottom-[-10rem] left-1/3 h-[28rem] w-[28rem] bg-slate-500/10",
  ];

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((blob, index) => (
        <motion.div
          key={blob}
          animate={{
            x: index % 2 === 0 ? [0, 14, -5, 0] : [0, -12, 10, 0],
            y: index % 2 === 0 ? [0, -12, 8, 0] : [0, 10, -8, 0],
            scale: [1, 1.04, 0.98, 1],
          }}
          transition={{ duration: 20 + index * 2, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute rounded-full blur-3xl ${blob}`}
        />
      ))}
    </div>
  );
}

export default FloatingBlobs;
