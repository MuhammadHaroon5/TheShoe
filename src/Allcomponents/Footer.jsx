import React from "react";

function Footer() {
  return (
    <div className="text-white bg-black ps-[10vw] md:ps-0 pb-10" id="Help">
      <div className="flex flex-col items-start py-20 md:flex-row justify-evenly">
        <div className="flex flex-col items-start justify-start h-[15rem]">
          <h3 className="my-2 font-sans text-2xl font-bold tracking-widest">
            Contact
          </h3>
          <ul className="flex flex-col items-start justify-center pt-4 space-y-4">
            <li className="flex items-end justify-end space-x-2">
              <span className="p-1 bg-white rounded-md ">
                <img
                  className="w-5"
                  src="../icons/footerIcon (2).png"
                  alt="Home:"
                />
              </span>
              <span className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">123/KPK/Pakistan</span>
            </li>
            <li className="flex items-end justify-end space-x-2">
              <span className="p-1 bg-white rounded-md ">
                <img
                  className="w-5"
                  src="../icons/footerIcon (3).png"
                  alt="Phone:"
                />
              </span>
              <span className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">+92 316 9761638</span>
            </li>
            <li className="flex items-end justify-end space-x-2">
              <span className="p-1 bg-white rounded-md ">
                <img
                  className="w-5"
                  src="../icons/footerIcon (1).png"
                  alt="Email:"
                />
              </span>
              <span className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">
                haroobrf@gmail.com
              </span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start justify-start h-[15rem]">
          <h3 className="my-2 font-sans text-2xl font-bold tracking-widest">
            Get Help
          </h3>
          <ul className="flex flex-col items-start justify-center pt-4 space-y-4">
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">FAQ</li>
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">Returns</li>
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">Shopping</li>
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">Payment Options</li>
          </ul>
        </div>

        <div className="flex flex-col items-start justify-start h-[15rem]">
          <h3 className="my-2 font-sans text-2xl font-bold tracking-widest">
            Our Stores
          </h3>
          <ul className="flex flex-col items-start justify-center pt-4 space-y-4">
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">Pakistan</li>
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">UAE</li>
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">England</li>
            <li className="pl-1 font-sans font-thin cursor-pointer hover:underline underline-offset-2">France</li>
          </ul>
        </div>

        <div className="flex flex-col items-start justify-start h-[15rem]">
          <h3 className="my-2 font-sans text-2xl font-bold tracking-widest">
            Follow Us
          </h3>
          <div className="flex items-center mt-5 space-x-3">
            <span className="flex items-center justify-center w-8 h-8 overflow-hidden duration-200 bg-gray-400 shadow-lg cursor-pointer hover:-translate-y-2 hover:bg-green-600 hover:scale-105 rounded-3xl hover:shadow-green-500">
              <img
                className="w-8 m-auto"
                src="../icons/followUs (1).png"
                alt="A"
              />
            </span>
            <span className="flex items-center justify-center w-8 h-8 overflow-hidden duration-200 bg-gray-400 shadow-lg cursor-pointer hover:-translate-y-2 hover:bg-green-600 hover:scale-105 rounded-3xl hover:shadow-green-500">
              <img
                className="relative m-auto w-9 bottom-1"
                src="../icons/followUs (2).png"
                alt="B"
              />
            </span>
            <span className="flex items-center justify-center w-8 h-8 overflow-hidden duration-200 bg-gray-400 shadow-lg cursor-pointer hover:-translate-y-2 hover:bg-green-600 hover:scale-105 rounded-3xl hover:shadow-green-500">
              <img
                className="w-6 m-auto"
                src="../icons/followUs (3).png"
                alt="C"
              />
            </span>
            <span className="flex items-center justify-center w-8 h-8 overflow-hidden duration-200 bg-gray-400 shadow-lg cursor-pointer hover:-translate-y-2 hover:bg-green-600 hover:scale-105 rounded-3xl hover:shadow-green-500">
              <img
                className="w-6 m-auto"
                src="../icons/followUs (4).png"
                alt="D"
              />
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start w-full md:items-center justify-evenly md:flex-row">
        <h3 className="font-sans text-start md:text-center md:text-xl xl:text-2xl">
          Designed By ❤ with ☕
        </h3>
        <a
          href="https://haroon-webdev.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="font-sans text-start md:text-center md:text-xl xl:text-2xl"
        >
          Developer{" "}
          <span className="text-[#dbb6b6] underline underline-offset-2">
            M.Haroon
          </span>
        </a>
      </div>
    </div>
  );
}

export default Footer;
