import React, { useState } from 'react'

export default function ToggleBar({question ,answer}) {
  const [toggle ,setToggle] = useState(false);


  const handleClick = () => {
    setToggle(!toggle);
  }

  return (
    <div onClick={handleClick} className='border-b-1 border-[#D3E6F2] pt-5 pb-5'>

        <div className='flex justify-between '>
          <p className='text-lg font-bold text-[#4e85ad]'>{question}</p>
          {!toggle ?<svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path fill-rule="evenodd" d="M5.575 13.729C4.501 15.033 5.43 17 7.12 17h9.762c1.69 0 2.618-1.967 1.544-3.271l-4.881-5.927a2 2 0 0 0-3.088 0l-4.88 5.927Z" clip-rule="evenodd"/>
          </svg> :
          <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path fill-rule="evenodd" d="M18.425 10.271C19.499 8.967 18.57 7 16.88 7H7.12c-1.69 0-2.618 1.967-1.544 3.271l4.881 5.927a2 2 0 0 0 3.088 0l4.88-5.927Z" clip-rule="evenodd"/>
          </svg>
          }
        </div>

        {toggle && (
          <p className='pt-5 text-md opacity-[75%] text-[#4e85ad] '>{answer}</p>
        )}
    </div>
  )
}

