import React from 'react'
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6'

export default function Pagination({pages,current=1,setPage}) {
    const pagesArray = Array.from({length:pages},(_,i)=>++i)
    return (
        <nav className='flex w-fit p-2.5 bg-dark-secondary rounded-2xl mx-auto my-5'>
            <button disabled={current == 1} onClick={()=>setPage(Number.parseInt(current) - 1)} className='text-[#CBD5E1] disabled:opacity-10 disabled:cursor-not-allowed! text-sm size-8 flex justify-center items-center'><FaAngleLeft/></button>
            <ul className='flex gap-2 px-4'>
                {pagesArray.map((page)=><li key={page}><button onClick={()=>setPage(page)} className={` flex justify-center items-center size-8  text-sm font-bold ${current == page ? "bg-primary text-black rounded-xl glow":"text-[#CBD5E1]" }`}>{page}</button></li>)}
            </ul>
            <button disabled={current == pages} className='text-[#CBD5E1] disabled:opacity-10 disabled:cursor-not-allowed! text-sm size-8 flex justify-center items-center' onClick={()=>setPage(Number.parseInt(current)+1)}><FaAngleRight/></button>
        </nav>
    )
}
