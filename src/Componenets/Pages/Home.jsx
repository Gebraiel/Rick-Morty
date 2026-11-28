import React from "react";
import { FaAngleRight } from "react-icons/fa6";
import FilterBar from "../ui/FilterBar";
import FreakyButton from "../ui/FreakyButton";
import CharacterCard from "../ui/CharacterCard";

export default function Home() {
  return (
    <>
    <section className="hero lg:h-[768px]">
      <div className="container relative h-full">
        <div className="lg:bg-dark bg-dark-secondary border border-[#134E4A]/20 rounded-2xl lg:py-0 py-6 overflow-hidden relative  lg:h-full ">
          <div className="absolute left-0 top-0 lg:hidden  -translate-1/4 size-40 bg-[#4CFF69] opacity-50 blur-3xl  rounded-full"></div>
          <div className=" z-10 relative  lg:h-full lg:bg-dark/50  flex flex-col justify-center lg:p-10 px-5 lg:m-0">
            <div className="text-white  lg:m-0 mb-5 mx-auto flex flex-col lg:justify-start lg:items-start justify-center items-center lg:text-start text-center space-y-5   ">
              <p className="text-[clamp(1.5rem,_0.8785rem_+_2.6519vw,_3rem)] leading-normal font-bold">
                Explore the{" "}
                <p className="text-primary font-freaky">
                  Rick and Morty Universe
                </p>
              </p>
              <p className="text-lg text-[#CBD5E1]">
                Discover characters, episodes, and locations from the chaotic
                world of Rick and Morty.{" "}
              </p>
              <FreakyButton>
                Start Exploring
                <span>
                  <FaAngleRight />
                </span>
                </FreakyButton>
            </div>
          </div>
          <div className="container lg:absolute lg:left-0 lg:top-0 lg:w-full lg:h-full z-0 lg:rounded-none rounded-2xl">
            <img
              class="w-full max-w-full lg:h-full lg:object-cover lg:object-center lg:rounded-none rounded-2xl"
              src="Hero-Image.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
    <section>
      <div className="container">
        <FilterBar/>
      </div>
    </section>
    <section>
      <div className="container">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4">
            <CharacterCard/>
            <CharacterCard/>
            <CharacterCard/>
            <CharacterCard/>
          </div>
      </div>
    </section>
    </>
  );
}
