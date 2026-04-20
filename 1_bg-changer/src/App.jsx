import React, { useState } from "react";

const App = () => {
  const [color, setColor] = useState("white");

  const changeColor = (btnColor) => {
    setColor(btnColor);
  };
  const defaultColor = () => {
    setColor("white");
  };

  return (
    <div style={{ background: color }} className="w-full h-screen transition-all duration-600">
      <div className="items-center justify-center flex pt-10">
        <span className="bg-white px-6 py-2 rounded-full text-center text-2xl font-semibold text-gray-900 shadow-xl">
          Background changer
        </span>
        <button onClick={defaultColor} className="bg-white px-6 py-2 rounded-full text-center text-2xl font-semibold text-gray-900 shadow-xl ml-4">reset</button>
      </div>

      <div className=" w-full gap-2 lg:w-[50%] bg-white rounded-full p-4 mx-auto flex justify-between mt-130 shadow-xl flex-wrap space-y-2 items-center">
        <button
          onClick={() => changeColor("red")}
          className="bg-red-700 px-4 py-1 rounded-full text-white "
        >
          RED
        </button>
        <button
          onClick={() => changeColor("green")}
          className="bg-green-700 px-4 py-1 rounded-full text-white "
        >
          GREEN
        </button>
        <button
          onClick={() => changeColor("yellow")}
          className="bg-yellow-400 px-4 py-1 rounded-full text-white "
        >
          YELLOW
        </button>
        <button
          onClick={() => changeColor("black")}
          className="bg-black px-4 py-1 rounded-full text-white "
        >
          BLACK
        </button>
        <button
          onClick={() => changeColor("purple")}
          className="bg-purple-700 px-4 py-1 rounded-full text-white "
        >
          PURPLE
        </button>
        <button
          onClick={() => changeColor("orange")}
          className="bg-orange-700 px-4 py-1 rounded-full text-white "
        >
          ORANGE
        </button>
        <button
          onClick={() => changeColor("blue")}
          className="bg-blue-700 px-4 py-1 rounded-full text-white "
        >
          BLUE
        </button>
      </div>
    </div>
  );
};

export default App;
