import React from "react";

function Services() {
  return (
    <div className="flex flex-col items-center justify-center w-full px-0 pt-32 pb-64 md:px-20" id="Services">
      <h1 className="text-4xl py-20 font-bold text-[#1a23e7] font-sans sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl">
        OUR SERVICES
      </h1>
      <div className="flex flex-col items-center md:flex-row justify-evenly">
       <div className="flex flex-col p-2 mx-4 md:mx-2 h-fit md:h-[20rem] lg:h-[15rem] justify-between items-center border border-green-600 rounded md:max-w-[36rem] hover:scale-[1.02] duration-200 shadow-md hover:shadow-green-600 cursor-pointer mt-5">
          <img className="w-20 m-auto sm:w-32 md:w-24 xl:w-32" src="../icons/services (2).png" alt="" />
          <h4 className="font-sans font-bold tracking-widest text-center">Fast Delivery</h4>
          <h6 className="font-sans font-thin tracking-wide text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam,
            nemo sed repellendus ipsa aliquid ipsum?
          </h6>
        </div>
       <div className="flex flex-col p-2 mx-4 md:mx-2 h-fit md:h-[20rem] lg:h-[15rem] justify-between items-center border border-green-600 rounded md:max-w-[36rem] hover:scale-[1.02] duration-200 shadow-md hover:shadow-green-600 cursor-pointer mt-5">
          <img className="w-20 m-auto sm:w-32 md:w-24 xl:w-32" src="../icons/services (1).png" alt="" />
          <h4 className="font-sans font-bold tracking-widest text-center">10 Days Replacement</h4>
          <h6 className="font-sans font-thin tracking-wide text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam,
            nemo sed repellendus ipsa aliquid ipsum?
          </h6>
        </div>
       <div className="flex flex-col p-2 mx-4 md:mx-2 h-fit md:h-[20rem] lg:h-[15rem] justify-between items-center border border-green-600 rounded md:max-w-[36rem] hover:scale-[1.02] duration-200 shadow-md hover:shadow-green-600 cursor-pointer mt-5">
          <img className="w-20 m-auto sm:w-32 md:w-24 xl:w-32" src="../icons/services (3).png" alt="" />
          <h4 className="font-sans font-bold tracking-widest text-center">1 Year Guarantee</h4>
          <h6 className="font-sans font-thin tracking-wide text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam,
            nemo sed repellendus ipsa aliquid ipsum?
          </h6>
        </div>
      </div>
    </div>
  );
}

export default Services;
