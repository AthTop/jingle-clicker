import { useState } from "react";
import bell from "@/assets/bell.png";

const Game = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((c) => c + 1);
  };
  return (
    <main className="flex flex-1 mx-auto mt-4">
      <div className="flex flex-col gap-4 pt-4 mx-auto">
        <h2 className="text-5xl font-bold tabular-nums text-center mb-16">Jingles: {count}</h2>
        <button
          className="cursor-pointer select-none border-none bg-tranasparent"
          onClick={handleClick}
        >
          <img src={bell} alt="a jingle bell" className="block w-full" draggable={"false"} />
        </button>
      </div>
    </main>
  );
};

export default Game;
