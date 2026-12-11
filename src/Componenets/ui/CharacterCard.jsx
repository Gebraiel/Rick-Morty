import React from 'react'
import { FaAngleRight } from "react-icons/fa6";

export default function CharacterCard({character}) {
    const {image,name,status} = character
    return (
        <div className='border border-[#0F766E]/50 rounded-3xl'>
            <div className="border border-[#0F766E]/50 rounded-3xl">
        <div>
            <img
                src={image}
                alt={name}
                className="rounded-tl-3xl rounded-tr-3xl w-full aspect-square object-cover"
            />
      </div>
    </div>
        <div className='flex justify-between p-3.5 border-t border-[#0F766E]/50'>
            <div>
                <strong className='text-white text-[16px]'>{name}</strong>
                <p className={`text-[#CBD5E1] text-sm before:contents-[""] before:inline-block before:size-2 ${status.toLowerCase() === 'dead' ? 'before:bg-red-500 before:drop-shadow-[0px_0px_4px_#fb2c36] ' : 'before:bg-primary before:drop-shadow-[0px_0px_4px_#4CFF69] '} before:rounded-full before:mr-1.5 `}>{character.status}</p>
            </div>
            <button className='text-primary size-10 rounded-full flex justify-center items-center border border-dark-secondary bg-dark-secondary'> 
                <FaAngleRight/>
            </button>
        </div>
    </div>
  )
}
