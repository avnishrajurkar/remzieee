import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on non-touch devices ideally, but for now we rely on mouse move
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
      if (!isVisible && e.clientX !== 0) setIsVisible(true);
    }

    const handleMouseOver = (e) => {
      const target = e.target;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    }
  }, [isVisible]);

  // Hide on mobile via CSS class
  return (
    <motion.div
      className="custom-cursor"
      animate={{
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
        scale: isHovered ? 2 : 1,
        backgroundColor: isHovered ? "#ccff00" : "transparent",
        borderColor: "#ccff00",
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28
      }}
      style={{
        border: isHovered ? 'none' : '2px solid #ccff00',
      }}
    />
  );
};

export default CustomCursor;
