import { useState, useEffect } from "react";
import { motion, useSpring } from "framer-motion";

export default function ProgressBar() {
  const [progress, setProgress] = useState(0);
  const spring = useSpring(0, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      setProgress(pct);
      spring.set(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [spring]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-px bg-transparent pointer-events-none">
      <motion.div
        className="h-full"
        style={{
          width: spring.get() + "%",
          background: "#5eead4",
          scaleX: 1,
          originX: 0,
        }}
        animate={{ width: progress + "%" }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
