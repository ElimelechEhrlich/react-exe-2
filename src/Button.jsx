import React from 'react'

export default function Button({currentMood, text, setMood, imageUrl}) {
  
  return (
    <button onClick={(e) => {setMood(imageUrl)}} className='m-3 w-20 rounded-2xl bg-amber-300 hover:bg-amber-600'>
        {text}
    </button>
  )
}
