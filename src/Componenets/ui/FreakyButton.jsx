import React from 'react'

export default function FreakyButton({children,className=""}) {
  return (
   <button className={`flex items-center gap-1 bg-primary w-fit text-black px-4.5 py-2.5 rounded-full font-bold hover:drop-shadow-[0_0_10px_#4CFF69] duration-300 ${className}`}>
                 {children}
    </button>
  )
}
