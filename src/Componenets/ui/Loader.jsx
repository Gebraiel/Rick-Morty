import React from 'react'
import { BiLoader } from 'react-icons/bi'

export default function Loader() {
  return (
    <p><span className='animate-spin'><BiLoader/></span> Loading ...</p>
  )
}
