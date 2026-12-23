import Image from 'next/image'
import { cn }  from '@/lib/utils'

interface Props {
  className?: string
  size?:      number   // px, both width and height (square)
  priority?:  boolean
}

/** Selo ISO 9001 da clínica (dourado, com a nuvem), PNG com fundo transparente. */
export function IsoSeal({ className, size = 200, priority = false }: Props) {
  return (
    <Image
      src="/images/selo-iso-9001.png"
      alt="Certificação ISO 9001"
      width={size}
      height={size}
      priority={priority}
      className={cn('w-auto', className)}
      style={{ width: size, height: size }}
    />
  )
}
