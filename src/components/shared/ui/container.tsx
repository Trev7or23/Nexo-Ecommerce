import type { ComponentProps } from 'react'
import { cn } from 'cn'

export default function Container({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div className={cn('mx-auto w-full max-w-[1200px] px-md md:px-xl', className)} {...props} />
  )
}
