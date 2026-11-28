import React from 'react'
import { CiFilter } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";

import FreakyButton from './FreakyButton';

export default function FilterBar() {
  return (
    <div className='flex md:flex-row flex-col gap-3 items-center bg-dark-secondary px-4 py-3 border border-[#115E59]/60 rounded-2xl '>
        <div className='w-full shrink relative' >
            <input type="text" placeholder="Search for a character..." className='bg-dark w-full pl-10 py-2.5 pr-4 rounded-xl text-white focus-within:drop-shadow-[0_0_5px_#4CFF69] '/>
            <span className='absolute left-5 top-3.5 -translate-x-1/2 size-4 text-white/60'><FaSearch/></span>
        </div>
        <div className='w-full grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 items-center gap-3 md:pl-3'>
            <select name="" id="" className='bg-dark py-2.5 px-4 rounded-xl text-white appearance-none focus-within:drop-shadow-[0_0_5px_#4CFF69]'>
                <option value="">All Status</option>
            </select>
            <select name="" id="" className='bg-dark py-2.5 px-4 rounded-xl text-white appearance-none focus-within:drop-shadow-[0_0_5px_#4CFF69]'>
                <option value=""> All Species</option>
            </select>
            <select name="" id="" className='bg-dark py-2.5 px-4 rounded-xl text-white appearance-none focus-within:drop-shadow-[0_0_5px_#4CFF69]'>
                <option value=""> All Gender</option>
            </select>
            <FreakyButton className="text-sm px-2 sm:w-fit w-full justify-center"><CiFilter /> Reset Filter</FreakyButton>
        </div>
    </div>
  )
}
