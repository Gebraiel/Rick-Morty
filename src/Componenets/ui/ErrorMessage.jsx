import React from 'react'

export default function ErrorMessage({message}) {
  return (
    <p className='text-red-500 text-xl italic text-center '>{message}</p>
  )
}
