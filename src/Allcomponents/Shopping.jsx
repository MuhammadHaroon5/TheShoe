import React from "react";
import { Products } from "./Data";
import Item from "./item";

function Shopping() {
  return (
    <div className="flex flex-col items-center justify-center" id="Shopping">
      <h1 className="text-4xl py-20 font-bold text-[#1a23e7] font-sans sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl">SHOPPING</h1>
        <div className="flex flex-wrap items-center w-full justify-evenly">
          {Products.map((item) => {
            return (
              <Item
                key={item.id}
                class={item.class}
                shoePic={item.shoePic}
                shoeName={item.shoeName}
                shoeType={item.shoeType}
                rating={item.rating}
                sold={item.sold}
                price={item.price}
                item={item}
              />
            );
          })}
      </div>
    </div>
  );
}

export default Shopping;
