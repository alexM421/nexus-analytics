import React from 'react'
import HeroSection from './sections/HeroSection'
import StructuralSection from './sections/StructuralSection'
import NumbersSection from './sections/NumbersSection'
import ReadySection from './sections/ReadySection'

const Landing = () => {


  return (
    <div className='w-full flex flex-col md:mt-[64px]'>
        <HeroSection/>
        <StructuralSection/>
        <NumbersSection/>
        <ReadySection/>
    </div>
  )
}

export default Landing