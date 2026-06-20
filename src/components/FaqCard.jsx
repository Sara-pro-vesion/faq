import React from 'react'
import ToggleBar from './ToggleBar'

export default function FaqCard() {


  return (
    <div className='bg-white w-[90%] max-w-[500px] h-fit absolute top-[120px] md:top-[160px] border-none rounded-lg p-5 flex flex-col'> 
        <div className='flex items-center mb-5'>
            <svg class="w-6 h-6 text-[#1E2938] dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M3 4a1 1 0 0 0-.822 1.57L6.632 12l-4.454 6.43A1 1 0 0 0 3 20h13.153a1 1 0 0 0 .822-.43l4.847-7a1 1 0 0 0 0-1.14l-4.847-7a1 1 0 0 0-.822-.43H3Z" clip-rule="evenodd"/>
            </svg>
            <h1 className='text-2xl text-[#1E2938] font-bold ml-5'>FAQs</h1>
        </div>
        <ToggleBar question={'how can i learn from this project ?'} answer={'beign able to play with ui elements ,implementing useState and getting comfortable with it.'} />
        <ToggleBar question={'how much time it took me ?'} answer={'probably one straight hour.'}/>
        <ToggleBar question={'What is the real win ?'} answer={'the real win is that this component is reusable so i can always implement them in other bigger webApps'}/>
    </div>
  )
}
