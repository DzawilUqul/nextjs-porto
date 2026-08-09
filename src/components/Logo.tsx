import React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  light?: boolean
  className?: string
}

const Logo = ({ light = false, className }: LogoProps) => {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-baseline gap-[3px] font-primary text-[26px] tracking-[2px] leading-none select-none",
        light ? 'text-white' : 'text-foreground',
        className
      )}
    >
      Dzawil
      <span className="text-violet-600">Uqul</span>
      <span className="inline-block h-2 w-2 rounded-full bg-violet-600 translate-y-[-3px]" />
    </Link>
  )
}

export default Logo