"use client"
import { useState } from "react"

interface Props {
  img: string
  title: string
}

export const DesignCard = ({ img, title }: Props) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Card */}
      <div
        onClick={() => setOpen(true)}
        className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500"
      >
        <img
          src={img}
          className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
        />

        <div className="p-5">
          <h3 className="text-lg font-medium text-gray-800 group-hover:text-rose-500 transition">
            {title}
          </h3>
        </div>
      </div>

      {/* FULL SCREEN MODAL */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
        >
          <img
            src={img}
            className="max-w-4xl w-full rounded-xl shadow-2xl"
          />
        </div>
      )}
    </>
  )
}