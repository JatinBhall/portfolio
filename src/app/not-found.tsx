import ActionButton from "@/components/actionButton"
import React from "react"

export default function NotFound() {
  return (
    <main className="w-full min-h-screen px-4 flex flex-col items-center justify-center text-center pb-24">
      <h1 className="font-solway font-bold text-[52px] leading-[1.2] text-primaryText">
        404
      </h1>
      <p className="text-2xl text-gray font-bold mt-2 mb-8">
        The page doesn&apos;t exist.
      </p>
      <ActionButton href="/">
        <span className="text-2xl font-bold text-primaryText">
          Back to Home
        </span>
      </ActionButton>
    </main>
  )
}
