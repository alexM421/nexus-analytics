'use client'

import Image from 'next/image'
import NavbarLink from './NavbarLink'
import { Button } from '../ui/button'
import Link from 'next/link'
import { NAVBAR_HEIGHT } from '@/lib/constants'

const Navbar = () => {
  return (
    <div 
      className='fixed w-full flex gap-4 pr-2 items-center z-20 justify-between bg-neutral-950 border-b-4 shadow-md shadow-neutral-800'
      style={{height: `${NAVBAR_HEIGHT}px`}}
      >
      
      <div className='flex items-center gap-6 '>
        <div className='flex items-center'>
          <Image
            src={"/logo3.png"}
            alt="logo"
            width={60}
            height={60}
            className='rounded-lg'
          />
          <h1 className='text-neutral-50 font-bold text-lg hover:text-white hover:cursor-pointer'>Nexus
            <span className='text-primary-600 hover:text-primary-500'>Analytics</span>
          </h1>
        </div>
        <div className='flex items-center gap-4'>
          <NavbarLink text="Platform"/>
          <NavbarLink text="Solution"/>
          <NavbarLink text="Network"/>
          <NavbarLink text="Documentation"/>
        </div>
      </div>
      <div className='flex gap-4 items-center'>
        <NavbarLink text='Sign In'/>
        <Button className='hover:cursor-pointer ' ><Link href="/getstarted">Get Started</Link></Button>
      </div>
    </div>
  )
}

export default Navbar   