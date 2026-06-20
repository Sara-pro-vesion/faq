import React from 'react'
import image from './assets/_ (6).jpeg'
import FaqCard from './components/FaqCard'

export default function App() {

  return (
    <div className='h-[100vh] bg-[#D3E6F2] relative flex justify-center'>
      <img src={image} alt='header image' className='object-cover w-[100vw] h-[200px] md:h-[250px]'/>
      <FaqCard/>
     </div>
  )
}
