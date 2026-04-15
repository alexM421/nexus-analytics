import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React from 'react';

const HeroSection = () => {
    return (
        <div  className="flex flex-col items-center select-none  justify-center h-screen bg-radial from-neutral-800 to-neutral-950 to-50%">
            <div className="w-[85%] flex flex-col gap-12 items-center justify-center">
                <div className="flex gap-2 items-center rounded-full bg-neutral-900 border border-neutral-700 py-1 px-2 w-fit">
                    <div className="w-2 h-2 rounded-lg  bg-secondary-600 animate-status-blink"></div>
                    <p className="text-neutral-200 text-xs">
                        SYSTEM V4.2 LIVE DEPLOYMENT
                    </p>
                </div>
                <h1 className="text-7xl text-neutral-50 font-bold text-center">
                    Precision Analytics for the
                    <br />
                    <span className="text-primary-600 text-shadow-md text-shadow-primary-700">
                        Informed Architect
                    </span>
                </h1>
                <p className="text-lg text-center text-neutral-100 w-[75%]">
                    Navigate high-density data landscapes with structural
                    clarity. ArchitectBI transforms raw signals into actionable
                    engineering intelligence.
                </p>
                <div className="flex gap-4">
                    <Button className="group text-lg font-bold px-8 py-8 rounded-xl w-[260px]">
                        Initialize Dashboard
                        <Image
                            className="mt-0.5 group-hover:ml-2 transition-all"
                            src="/arrow-right.svg"
                            alt="arrow right"
                            width={20}
                            height={20}
                        />
                    </Button>
                    <Button
                        variant="secondary"
                        className="text-lg font-bold px-8 py-8 rounded-xl hover:opacity-100 hover:border-neutral-300  transition-all duration-300"
                    >
                        Technical Specs
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
