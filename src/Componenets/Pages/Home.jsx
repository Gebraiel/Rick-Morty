import React, { useEffect, useRef, useState } from "react";
import { FaAngleRight } from "react-icons/fa6";
import FilterBar from "../ui/FilterBar";
import FreakyButton from "../ui/FreakyButton";
import CharacterList from "../ui/CharacterList";
import Pagination from "../ui/Pagination";
import { useSearchParams } from "react-router";
import { useQuery } from "@apollo/client/react";
import { GET_CHARACTERS } from '../../queries/GetCharcter'

export default function Home() {
  const [params,setParams] = useSearchParams();
  const [currentPage,setCurrentPage] = useState(1);
  const { data, loading, error } = useQuery(GET_CHARACTERS, {
      variables: {
          page: Number(currentPage),
      },
  });
  const characters = data?.characters?.results || []
  const totalPages = data?.characters?.info?.pages;

  const lastRequestRef = useRef(0);
  // Make only one request every 500ms 
  function setPage(page) {
    const now = Date.now();

    if (now - lastRequestRef.current < 10000) {
      return;
    }
    console.log("Change Page")
    lastRequestRef.current = now;

    setParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("page", String(page));
      return newParams;
    });
  }
  useEffect(()=>{
    const page =params.get('page') 
    if(page)
      setCurrentPage(page)
  },[params])
  return (
    <>
    <section className="hero lg:h-[768px]">
      <div className="container relative h-full">
        <div className="lg:bg-dark bg-dark-secondary border border-[#134E4A]/20 rounded-2xl lg:py-0 py-6 overflow-hidden relative  lg:h-full ">
          <div className="absolute left-0 top-0 lg:hidden  -translate-1/4 size-40 bg-[#4CFF69] opacity-50 blur-3xl  rounded-full"></div>
          <div className=" z-10 relative  lg:h-full lg:bg-dark/50  flex flex-col justify-center lg:p-10 px-5 lg:m-0">
            <div className="text-white  lg:m-0 mb-5 mx-auto flex flex-col lg:justify-start lg:items-start justify-center items-center lg:text-start text-center space-y-5   ">
              <div className="text-[clamp(1.5rem,_0.8785rem_+_2.6519vw,_3rem)] leading-normal font-bold">
                Explore the{" "}
                <p className="text-primary font-freaky">
                  Rick and Morty Universe
                </p>
              </div>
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
              className="w-full max-w-full lg:h-full lg:object-cover lg:object-center lg:rounded-none rounded-2xl"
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
          <CharacterList characters={characters} loading={loading} error ={error}/>
          <Pagination pages={totalPages} current={currentPage} setPage={setPage}/>
      </div>
    </section>
    </>
  );
}
