import React from 'react'
import { CiFilter } from "react-icons/ci";

export default function FilterBar() {
  return (
    <div className='flex items-center bg-dark-secondary px-4 py-3 '>
        <div className='w-full shrink' >
            <input type="text" className='bg-dark w-full pl-10 py-2.5 pr-4 rounded-xl '/>
        </div>
        <div className='w-full grid lg:grid-cols-4 grid-cols-3 items-center gap-3 pl-3'>
            <select name="" id="" className='bg-dark py-2.5 px-4 rounded-xl text-white appearance-none'>
                <option value="">All Status</option>
            </select>
            <select name="" id="" className='bg-dark py-2.5 px-4 rounded-xl text-white appearance-none'>
                <option value=""> All Species</option>
            </select>
            <select name="" id="" className='bg-dark py-2.5 px-4 rounded-xl text-white appearance-none'>
                <option value=""> All Gender</option>
            </select>
            <button className='flex items-center  gap-1 bg-primary py-2.5 px-4 rounded-xl font-bold text-black'><CiFilter /> Reset Filter</button>
        </div>
    </div>
  )
}
