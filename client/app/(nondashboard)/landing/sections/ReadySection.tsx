import { Button } from '@/components/ui/button'
import React from 'react'

const ReadySection = () => {
  return (
    <div className='bg-neutral-900  px-48 py-32 xl:py-48'>
        <div className='w- max-w-[1500px] m-auto h-full rounded-xl bg-neutral-800 flex flex-col p-20 xl:p-30 gap-8 items-center justify-center'>
            <h1 className='text-5xl xl:text-6xl text-center font-bold text-neutral-50'>Ready to Blueprint Your Data Future?</h1>
            <p className='w-[70%] text-center opacity-90'>Join the next generation of informed architects today. Secure your precision workspace and scale with confidence.</p>
            <div className='flex items-center gap-4'>
                <Button className='p-8 font-bold text-xl'>Initialize Enterprise Suite</Button>
                <Button className='p-8 font-bold text-xl' variant="secondary">Request Architecture Review</Button>
            </div>
            <p className='uppercase text-xs opacity-60'>No credit card required. SOC2 Compliance Guaranteed.</p>
        </div>
    </div>
  )
}

export default ReadySection