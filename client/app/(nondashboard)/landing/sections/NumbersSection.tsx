'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { animate, useInView } from 'framer-motion'

type StatItem = {
  end: number
  suffix: string
  decimals: number
  label: string
  headingClass: string
  /** Stagger delay after section is in view (seconds) */
  delay: number
}

const STATS: StatItem[] = [
  {
    end: 480,
    suffix: 'TB',
    decimals: 0,
    label: 'DATA INDEXED DAILY',
    headingClass: 'text-primary-500',
    delay: 0,
  },
  {
    end: 99.99,
    suffix: '%',
    decimals: 2,
    label: 'SYSTEM UPTIME',
    headingClass: 'text-secondary-400',
    delay: 0.08,
  },
  {
    end: 12,
    suffix: 'ms',
    decimals: 0,
    label: 'QUERY LATENCY',
    headingClass: 'text-neutral-50',
    delay: 0.16,
  },
  {
    end: 2.4,
    suffix: 'k',
    decimals: 1,
    label: 'ENTERPRISE NODES',
    headingClass: 'text-cyan-400',
    delay: 0.24,
  },
]

function AnimatedStat({
  end,
  suffix,
  decimals,
  label,
  headingClass,
  delay,
  startWhen,
}: StatItem & { startWhen: boolean }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!startWhen) return

    const controls = animate(0, end, {
      duration: 1.35,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    })

    return () => controls.stop()
  }, [startWhen, end, delay])

  const text =
    decimals > 0
      ? `${display.toFixed(decimals)}${suffix}`
      : `${Math.round(display)}${suffix}`

  return (
    <div className="flex flex-col justify-center gap-2">
      <h2 className={`text-6xl font-bold tabular-nums ${headingClass}`}>{text}</h2>
      <p className="font-medium text-md">{label}</p>
    </div>
  )
}

const NumbersSection = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })

  return (
    <div className="bg-neutral-950 py-24 xl:py-48 gap-20 xl:gap-40 flex flex-col px-8 max-w">
      <div
        ref={ref}
        className="grid grid-cols-4 mx-auto flex-1 w-full max-w-[1500px]"
      >
        {STATS.map((stat) => (
          <AnimatedStat key={stat.label} {...stat} startWhen={inView} />
        ))}
      </div>
      <div className="flex-1 flex flex-col gap-12 items-center">
        <p className="text-neutral-50 text-lg font-medium opacity-80 tracking-widest">
          TRUSTED BY ARCHITECTURAL LEADERS
        </p>
        <div className="bg-black opacity-30 gap-24 justify-center items-center flex w-full p-2">
          <Image
            src="/NumbersSectionIcons/Partner.png"
            alt="Partner Icon"
            width={40}
            height={40}
          />
          <Image
            src="/NumbersSectionIcons/Partner2.png"
            alt="Partner Icon"
            width={40}
            height={40}
          />
          <Image
            src="/NumbersSectionIcons/Partner3.png"
            alt="Partner Icon"
            width={40}
            height={40}
          />
          <Image
            src="/NumbersSectionIcons/Partner4.png"
            alt="Partner Icon"
            width={40}
            height={40}
          />
        </div>
      </div>
    </div>
  )
}

export default NumbersSection
