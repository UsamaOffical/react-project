import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

function ProductPage() {
  const { data, isToggle, setIsToggle } = useContext(UserContext);

  const toggleTheme = () => {
    setIsToggle(!isToggle);
  };

  return (
    <div className="flex flex-col my-10 gap-y-4">
    {data && 
    <>
    <div className="flex gap-2 items-center w-60 text-black mx-auto">
        {" "}
        <button onClick={toggleTheme}>Toggle</button>
      </div>
      <div
        className={`w-full max-w-60 flex ${isToggle ? "bg-white text-black" : "bg-black text-white"} flex-col   mx-auto p-4 transition-all duration-300 `}
      >
        <img
          src={data.imageUrl}
          alt=""
          className="w-full overflow-hidden object-cover"
        />
        <div className="flex flex-col my-2">
          <h3 className="text-base font-medium">{data.productName}</h3>
          <p className="text-base font-medium">{data.price}</p>
        </div>
      </div>
    </>}

      
    </div>
  );
}

export default ProductPage;
