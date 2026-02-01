import React from "react";
import { useCart } from "react-use-cart";
import { Link } from "react-router-dom";

function Cart() {
  const {
    isEmpty,
    totalUniqueItems,
    items,
    cartTotal,
    updateItemQuantity,
    removeItem,
    emptyCart,
  } = useCart();
  //
  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center z-[999]">
        <h1 className="font-sans text-2xl text-center mt-36 md:text-3xl lg:text-4xl xl:text-5xl md:tracking-wider xl:tracking-widest">
          Your Cart is empty Now!
        </h1>
        <button className="px-2 py-1 mt-10 mb-5 font-bold border-b-4 border-green-700">
          <Link className="myLink" to="/Main">
            ← Shop Now
          </Link>
        </button>
      </div>
    );
  } else {
    return (
      <div className="flex flex-col items-center justify-center pb-5 mt-20 z-[999]">
        <div className="flex-row upper d-flex justify-content-between">
          {" "}
          <h1 className="text-4xl py-20 font-bold text-[#1a23e7] font-sans sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl">
            SHOPPING CART
          </h1>
          <h1 className="text-2xl font-bold tracking-widest sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
            {totalUniqueItems} Items
          </h1>
        </div>
        <div className="flex flex-col w-full md:flex-row">
          <div className="w-full md:w-2/3">
            {items.map((item, index) => {
              return (
                <div
                  className="flex flex-col md:flex-row m-4 border-black border rounded-md h-[18rem] justify-between py-1"
                  key={index}
                >
                  <div className="border-r-2 h-[5rem] relative flex justify-center items-center px-10 border-white md:h-full">
                    <img
                      className="md:w-[15rem] w-[8rem] m-auto"
                      src={item.shoePic}
                      alt={item.shoeName}
                    />
                  </div>
                  <div className="flex flex-col items-center w-full space-y-3 justify-evenly xl:flex-row">
                    <h3 className="text-2xl">
                      Price:
                      <span className="font-thin ps-3">{item.price}</span>
                    </h3>
                    <h3 className="text-2xl">
                      Quantity:
                      <span className="font-thin ps-3">{item.quantity}</span>
                    </h3>
                    <div className="btnDiv">
                      <button
                        className="h-8 mr-1 text-2xl font-bold text-white bg-black border border-white rounded w-9"
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <button
                        className="h-8 mr-1 text-2xl font-bold text-white bg-black border border-white rounded w-9"
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="px-2 py-1 font-bold text-white bg-red-600 border border-white rounded-md"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove Item
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col items-start w-full px-8 py-20 mt-3 rounded-md bg-green-800/10 md:w-1/3 justify-evenly md:justify-start md:space-y-4">
            <h2 className="font-sans text-2xl font-thin xl:text-4xl xl:tracking-widest">
              Total:{" "}
              <span className="font-mono font-bold">
                ${Math.floor(cartTotal)}
              </span>
            </h2>
            <h2 className="font-sans text-2xl font-thin xl:text-4xl xl:tracking-wide xl:pt-10">
              Delivery Fee:{" "}
              <span className="font-mono font-bold">
                ${Math.floor(cartTotal)} + 50
              </span>
            </h2>
            <h2 className="font-sans text-2xl font-thin xl:text-4xl xl:tracking-widest xl:pt-10">
              Subtotal:{" "}
              <span className="font-mono font-bold">
                ${Math.floor(cartTotal + 50)}
              </span>
            </h2>
            <button
              className="px-2 py-1 mt-4 text-2xl font-bold bg-red-700 border border-black rounded-md"
              onClick={emptyCart}
            >
              Clear Cart
            </button>
            <button className="px-2 py-1 mt-4 text-2xl font-bold bg-green-700 border border-black rounded-md">
              Order Now
            </button>
            <button className="px-2 py-1 mt-10 mb-5 font-bold border-b-4 border-green-700 md:fixed bottom-5 right-5">
              <Link className="myLink" to="/Main">
                ← Continue Shopping
              </Link>
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default Cart;
