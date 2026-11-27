import React from 'react'
import Logo from './Logo'
import Nav from './Nav'
import ModeToggle from '../../ui/ModeToggle'

export default function Header() {
  return (
    <header>
        <div className='container py-7 flex justify-between items-center '>
            <div className='w-full '>
              <Logo/>
            </div>
            <div className="lg:w-full lg:grow w-fit flex justify-end">
                <Nav/>
            </div>
            <div className="lg:block hidden w-full">
                          <div className='lg:block hidden'><ModeToggle/></div>
            </div>
        </div>
    </header>
  )
}
