import { useReveal } from '../hooks/useReveal.js'

/**
 * Wraps children in a scroll-triggered entrance animation.
 * `delay` staggers items; `as` lets you change the wrapper element.
 */
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, visible] = useReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal--in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}