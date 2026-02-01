import React from "react";

function Home() {
  return (
    <div className="flex flex-col md:flex-row h-fit">
      <div className="px-2 h-fit md:w-1/2">
        <h1 className="font-sans text-5xl font-bold tracking-wider text-[#1a23e7] lg:ps-9 sm:text-6xl md:text-7xl lg:text-8xl 2xl:text-9xl">THE SHOE</h1>
        <p className="font-sans font-thin text-justify lg:ps-10 md:text-xl lg:pr-14 lg:tracking-wider lg:py-5 lg:leading-10">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam
          perspiciatis, quasi, voluptatum nam voluptas quidem reprehenderit ea
          laboriosam corporis iusto similique sint. Deserunt est voluptatibus
          consectetur, voluptatem doloribus nihil officiis. Lorem ipsum dolor,
          sit amet consectetur adipisicing elit. Laboriosam error quo quibusdam,
          eius eligendi esse recusandae, iusto alias beatae distinctio nesciunt
          sed animi, nihil qui et consectetur ullam numquam aperiam veniam
          praesentium voluptatem saepe? Nihil beatae, doloribus consequuntur
          molestiae doloremque, amet quisquam sunt voluptates ducimus
          consequatur in voluptatem est animi.
        </p>
      </div>
      <div className="relative mt-60 h-fit md:w-1/2 md:mt-56 xl:mt-72 -z-10">
        <img className="absolute inset-0 m-auto w-full max-w-[35rem] xl:max-w-[40rem]" src="./icons/myIcon (11).png" alt="" />
        <img className="absolute inset-0 z-10 m-auto w-full max-w-[26rem] xl:max-w-[30rem]" src="./icons/shoe.png" alt="" />
      </div>
    </div>
  );
}

export default Home;
