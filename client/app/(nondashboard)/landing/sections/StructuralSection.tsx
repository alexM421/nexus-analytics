import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const StructuralSection = () => {
    return (
        <div className="h-screen md:h-auto flex flex-col px-8 py-24 bg-neutral-900 gap-12">
            <div className='max-w-[1500px] m-auto flex flex-col gap-8'>
                <div className="flex flex-col gap-4">
                <h1 className="text-neutral-50 font-bold text-3xl">
                    Structural Modules
                </h1>
                <p className="text-neutral-100 text-md font-light w-[50%]">
                    Deep-stack intelligence designed for enterprise governance
                    and rapid data exploration.
                </p>
            </div>
            <div className="grid grid-cols-3 grid-rows-5 flex-1 gap-6">
                <div className="group flex flex-col row-span-3 col-span-2 gap-4 rounded-lg bg-neutral-800 p-8">
                    <Image
                        src="/StructuralSectionIcons/Icon1.png"
                        alt="Executive Dashboard Icon"
                        width={24}
                        height={24}
                    />
                    <h2 className="text-2xl font-bold text-neutral-50">
                        Executive Dashboard
                    </h2>
                    <p className="max-w-xl font-light">
                        Real-time macro perspective of your entire
                        infrastructure. Customizable widget architecture for
                        mission-critical KPIs.
                    </p>
                    <div className="grid grid-cols-5 gap-4 flex-1  min-h-[180px] items-end">
                        <div className="bg-neutral-700 opacity-70 h-5/8 group-hover:h-6/8 transition-all duration-800"></div>
                        <div className="bg-neutral-700 opacity-70 h-3/8 group-hover:h-4/8 transition-all duration-800 delay-75"></div>
                        <div className="bg-neutral-700 opacity-70 h-6/8 group-hover:h-7/8 transition-all duration-800 delay-150"></div>
                        <div className="bg-neutral-700 opacity-70 h-4/8 group-hover:h-5/8 transition-all duration-800 delay-225"></div>
                        <div className="bg-neutral-700 opacity-70 h-2/8 group-hover:h-3/8 transition-all duration-800 delay-300"></div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 row-span-3 col-span-1 rounded-lg bg-neutral-800 p-8">
                    <Image
                        src="/StructuralSectionIcons/Icon2.png"
                        alt="Data Explorer Icon"
                        width={24}
                        height={24}
                    />
                    <h2 className="text-2xl font-bold text-neutral-50">
                        Executive Dashboard
                    </h2>
                    <p className="max-w-xl font-light">
                        Real-time macro perspective of your entire
                        infrastructure. Customizable widget architecture for
                        mission-critical KPIs.
                    </p>
                    <div className="flex flex-col gap-4 mt-auto">
                        <hr className="w-full h-px bg-neutral-700 opacity-30" />
                        <div className="flex justify-between items-center">
                            <p className="text-sm text-shadow-md text-shadow-neutral-700 opacity-80">
                                LATENCY : 12ms
                            </p>
                            <p className="text-sm text-shadow-md text-shadow-neutral-700 text-secondary-400">
                                ACTIVE
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-4 row-span-2 col-span-1 rounded-lg bg-neutral-800 p-8">
                    <Image
                        src="/StructuralSectionIcons/Icon3.png"
                        alt="Governance"
                        width={24}
                        height={24}
                    />
                    <h2 className="text-2xl font-bold text-neutral-50">
                        Governance
                    </h2>
                    <p className="max-w-xl font-light">
                        SOC2-compliant audit trails and granular RBAC for total
                        environmental control.
                    </p>
                    <div className="flex p h-[42px] gap-2 bg-black p-4 rounded-md">
                        <div className="h-2 w-2 bg-cyan-400 rounded-full"></div>
                        <div className="h-2 w-2 bg-cyan-400 opacity-70 rounded-full"></div>
                        <div className="h-2 w-2 bg-cyan-400 opacity-40 rounded-full"></div>
                    </div>
                </div>
                <div className="flex  gap-4 row-span-2 col-span-2 rounded-lg bg-neutral-800 p-8">
                    <div className="flex flex-col flex-1 justify-center gap-4">
                        <h2 className="text-2xl font-bold text-neutral-50">
                            Precision Network Mesh
                        </h2>
                        <p className="max-w-xl font-light">
                            Seamlessly connect disparate data sources into a
                            unified architectural fabric without additional ETL
                            overhead.
                        </p>
                        <Link
                            href="/connectors"
                            className="flex items-center gap-2 group/link"
                        >
                            <p className="font-bold text-primary-400 opacity-90 hover:opacity-100 transition-all">
                                EXPLORE CONNECTORS
                            </p>
                            <Image
                                src="/StructuralSectionIcons/Icon4Arrow.png"
                                alt="Diagonal Arrow"
                                className='group-hover/link:ml-2 transition-all'
                                width={11}
                                height={11}
                            />
                        </Link>
                    </div>
                    <div className="relative flex flex-1 items-center justify-center rounded-md">
                        <div
                            className="absolute inset-0 rounded-md bg-neutral-700 opacity-10"
                            aria-hidden
                        />
                        <Image
                            className="relative z-10"
                            src="/StructuralSectionIcons/Icon4.png"
                            alt="Precision Network Mesh Icon"
                            width={48}
                            height={48}
                        />
                    </div>
                </div>
            </div>
                </div>
        </div>
    );
};

export default StructuralSection;
