import React from 'react'
import { FaAngleRight } from "react-icons/fa6";

export default function CharacterCard() {
  return (
    <div className='border border-[#0F766E]/50 rounded-3xl'>
        <div>
            <img className='rounded-3xl' src="/Hero-Image.png" alt="Character Image" />
        </div>
        <div className='flex justify-between p-3.5 border-t border-[#0F766E]/50'>
            <div>
                <strong className='text-white text-[16px]'>Name</strong>
                <p className='text-[#CBD5E1] text-sm before:contents-[""] before:inline-block before:size-2 before:bg-primary before:rounded-full before:mr-1.5 before:drop-shadow-[0px_0px_4px_#4CFF69]'>Alive.Unknown</p>
            </div>
            <button className='text-primary size-10 rounded-full flex justify-center items-center border border-dark-secondary bg-dark-secondary'> 
                <FaAngleRight/>
            </button>
        </div>
    </div>
  )
}
