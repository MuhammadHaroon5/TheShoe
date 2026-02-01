import React from "react";
import { useCart } from "react-use-cart";

function Item(props) {
  const { addItem } = useCart();
  return (
    <div className="max-w-[15rem] min-w-[10rem] sm:m-3 rounded hover:shadow-green-600 duration-300 my-5 sm:my-3 hover:scale-105 sm:max-w-[30rem] h-[25rem] border shadow-lg shadow-black border-white w-full mx-[20vw] sm:mx-0 sm:w-[45%] md:w-[30%] xl:w-[21%] m-1">
      <div className="relative overflow-hidden h-1/2">
        <img className="absolute inset-0 z-10 m-auto rotate-[-20deg] w-full max-w-[13rem]" src={props.shoePic} alt={props.shoeName} />
        <div className="absolute top-0 w-[150%] h-[80%] bg-gradient-to-r from-green-600 via-blue-600 to-pink-400 rounded-b-full"></div>
      </div>
      <div className="flex flex-col items-start justify-between px-3">
        <h3 className="font-sans text-2xl font-bold tracking-widest">{props.shoeName}</h3>
        <h5 className="font-sans font-thin tracking-wide">{props.shoeType}</h5>
        <div className="flex items-center justify-center mt-1 font-bold tracking-widest">
          <img className="w-6 mr-4" src="./icons/icon.png" alt="Rating" />
          {props.rating}
        </div>
          <h6 className="mt-2 font-thin tracking-widest">{props.sold} sold</h6>

          <h5 className="flex justify-center w-full px-2 py-1 border border-black rounded hover:border-green-700">
            <span className="mr-2 font-thin">USD </span>
            <span className="mr-2 font-bold">{props.price}</span>
          </h5>
        <button
          className="w-full px-2 py-1 mt-1 font-bold duration-200 border-2 border-green-600 rounded hover:rounded-3xl"
          onClick={() => {
            addItem(props.item);
            let msg = document.querySelector(".msg");
            msg.style.display = "block"
            setTimeout(() => {
              msg.style.display = "none"
            }, 1500);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Item;
