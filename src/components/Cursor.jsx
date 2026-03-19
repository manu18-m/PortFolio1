import { useEffect, useState } from "react";

export default function Cursor() {

  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {

    const move = e =>
      setPos({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", move);

  }, []);

  return (
    <div
      style={{
        left: pos.x,
        top: pos.y,
      }}
      className="fixed w-4 h-4 bg-cyan-400 rounded-full pointer-events-none"
    />
  );
}