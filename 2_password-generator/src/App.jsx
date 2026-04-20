import { useEffect, useRef, useState } from "react";
import { FaRegCopy } from "react-icons/fa6";

const App = () => {
  const [length, setLength] = useState(8);
  const [numbers, setNumbers] = useState(false);
  const [characters, setCharacters] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef() 

  const passwordGenerator = () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numbers) str += "0123456789";
    if (characters) str += "!@#$%^&*";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  };

  const copyPasswordToClipboard = () => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }

  useEffect(() => {
    passwordGenerator();
  }, [length, numbers, characters]);

  return (
    <div className="mx-auto w-full max-w-lg mt-14 bg-gray-700 rounded-xl py-4 shadow-xl">
      <div className="flex flex-col py-1 px-4">
        <h1 className="text-lg text-gray-50 text-center mb-1">
          Password Generator
        </h1>
        {/* input and checkboxes */}
        <div className="flex flex-col items-center px-4 gap-y-4 ">
          {/* input and copy btn */}
          <div className="flex items-center w-full ">
            <input
              type="text"
              value={password}
              ref={passwordRef}
              readOnly
              className="outline-none w-full py-1 px-2 flex-1 text-gray-700 font-semibold bg-white rounded-tl-sm rounded-bl-sm"
              placeholder="password"
            />
            <button onClick={copyPasswordToClipboard} className="bg-orange-400 px-2 py-2 rounded-tr-sm rounded-br-sm cursor-pointer hover:bg-amber-500 transition-all duration-300">
              <FaRegCopy className="text-white" />
            </button>
          </div>
          {/* range/length , numbers,  characters */}
          <div className="flex items-center justify-between w-full">
            {/* range length */}
            <div className="flex gap-2 ">
              <input
                type="range"
                onChange={(e) => setLength(e.target.value)}
                min={6}
                max={40}
              />
              <label className="text-orange-400">
                Length: (<span className="text-white px-0.5">{length}</span>)
              </label>
            </div>
            {/* numbers */}
            <div className="flex  ">
              <input
                type="checkbox"
                id="numbers"
                onClick={() => setNumbers((prev) => !prev)}
              />
              <label htmlFor="numbers" className="text-orange-400">
                Numbers
              </label>
            </div>
            {/* characters */}
            <div className="flex  ">
              <input
                type="checkbox"
                id="characters"
                onClick={() => setCharacters((prev) => !prev)}
              />
              <label htmlFor="characters" className="text-orange-400">
                Characters
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
