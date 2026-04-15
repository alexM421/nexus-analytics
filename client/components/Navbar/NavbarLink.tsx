"use client"

import React from 'react'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const NavbarLink = ({ text }: {text: string}) => {

  const [displayUnderline, setDisplayUnderline] = useState(false)

  return (
    <Link
        href="#Platform"
        className='font-normal text-normal text-neutral-200 hover:text-primary-600 relative mt-0.5'
        >
        <motion.span
            className="inline-block"
            whileHover={{ y: -2, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            onHoverStart={() => setDisplayUnderline(true)}
            onHoverEnd={() => setDisplayUnderline(false)}
        >
            {text}
        </motion.span>
        <div className={`absolute bottom-0.5 transition-all duration-100 bg-primary-700 h-0.5  ${displayUnderline? 'opacity-100 w-full':'opacity-100 w-0'}`}
        ></div>
    </Link>
  )
}

export default NavbarLink