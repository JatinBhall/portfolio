"use client"

import React from 'react'

function FloatingCard({
    top,
    left,
    bgColor,
    children
}: {
    top: number;
    left: number;
    bgColor: string;
    children: React.ReactNode;
}) {
    console.log(top, left);

    return (
        <div className='absolute h-[130px] w-[130px] flex justify-center items-center p-4'
            style={{
                top,
                left,
                backgroundColor: bgColor,
            }}
        >
            {children}
        </div>
    )
}

export default FloatingCard