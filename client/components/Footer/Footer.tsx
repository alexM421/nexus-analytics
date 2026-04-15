import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col px-8 py-12 bg-black gap-12'>
        <div className='flex justify-between items-center'>
            <div className='flex flex-col gap-4'>
                <Image
                    src="/logo2.png"
                    alt="Logo"
                    width={40}
                    height={40}
                />
                <p className='opacity-95 max-w-96 lg:max-w-124 text-sm'>Precision infrastructure for the world&apos;s most demanding
                data ecosystems. Engineered for clarity, built for speed.</p>
            </div>
            <div className='flex gap-4'>
                <Link href="" className='text-sm opacity-90 w-40'><p className='w-fit hover:text-primary-500'>PRIVACY POLICY</p></Link>
                <Link href="" className='text-sm opacity-90 w-40'><p className='hover:text-primary-500'>TERMS OF SERVICE</p></Link>
                <Link href="" className='text-sm opacity-90 w-40'><p className='hover:text-primary-500'>SECURITY ARCHITECTURE</p></Link>
                <Link href="" className='text-sm opacity-90 w-40'><p className='hover:text-primary-500'>SYSTEM STATUS</p></Link>
            </div>
        </div>
        <div className='flex justify-between items-center'>
            <p className='text-xs opacity-80'>© 2024 ArchitectBI Precision Systems. All rights reserved.</p>
            <div className='flex gap-4 opacity-80'>
                <Image
                    src="/Footer/Icon1.svg"
                    className='hover:cursor-pointer hover:text-primary'
                    alt="Icon 1"
                    width={15}
                    height={12}
                />
                <Image
                    src="/Footer/Icon2.svg"
                    className='hover:cursor-pointer hover:text-primary'
                    alt="Icon 2"
                    width={15}
                    height={12}
                />
                <Image
                    src="/Footer/Icon3.svg"
                    className='hover:cursor-pointer hover:text-primary'
                    alt="Icon 3"
                    width={12}
                    height={15}
                />
            </div>
        </div>
    </div>
  )
}

export default Footer