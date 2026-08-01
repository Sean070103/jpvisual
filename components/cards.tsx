'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ServiceCardProps {
  image: string
  title: string
  description: string
}

export function ServiceCard({ image, title, description }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative overflow-hidden group cursor-pointer bg-gray-900 rounded-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-500 ${
            isHovered ? 'opacity-40' : 'opacity-20'
          }`}
        ></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 text-balance">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed text-pretty">{description}</p>

        {/* Hover border */}
        <div
          className={`mt-4 h-1 bg-gradient-to-r from-yellow-500 to-yellow-400 transition-all duration-500 ${
            isHovered ? 'w-12' : 'w-0'
          }`}
        ></div>
      </div>
    </div>
  )
}

interface PortfolioItemProps {
  image: string
  title: string
  category: string
  year: string
}

export function PortfolioItem({ image, title, category, year }: PortfolioItemProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative overflow-hidden group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative h-80 overflow-hidden rounded-lg">
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110 blur-sm' : 'scale-100 blur-0'
          }`}
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-500 ${
            isHovered ? 'opacity-60' : 'opacity-0'
          }`}
        ></div>

        {/* Content on hover */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-yellow-500 text-sm font-semibold mb-4">{category}</p>
            <button className="px-6 py-2 border border-white text-white hover:bg-yellow-500 hover:border-yellow-500 transition-colors duration-300">
              View Story
            </button>
          </div>
        </div>

        {/* Bottom info - always visible */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
          <p className="text-white font-semibold">{title}</p>
          <p className="text-gray-400 text-sm">{year}</p>
        </div>
      </div>
    </div>
  )
}

interface TestimonialCardProps {
  image: string
  name: string
  role: string
  testimonial: string
}

export function TestimonialCard({ image, name, role, testimonial }: TestimonialCardProps) {
  return (
    <div className="flex-shrink-0 w-80 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-8 flex flex-col justify-between">
      {/* Quote */}
      <p className="text-lg text-gray-200 mb-6 italic leading-relaxed">"{testimonial}"</p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 rounded-full overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-white font-semibold">{name}</p>
          <p className="text-yellow-500 text-sm">{role}</p>
        </div>
      </div>
    </div>
  )
}
