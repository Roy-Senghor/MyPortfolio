import { useRef } from 'react'
import { useInView } from '../hooks/useInView'

export default function AnimSection({ children, style }) {
  const ref = useRef()
  const inView = useInView(ref)
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(40px)',
      transition: 'opacity 0.7s ease, transform 0.7s ease',
      ...style
    }}>
      {children}
    </div>
  )
}