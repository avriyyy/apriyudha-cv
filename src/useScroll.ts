import { useEffect, useState } from 'react'

export function useScroll() {
  const [active, setActive] = useState('beranda')
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section')]
    const walker = document.querySelector<HTMLElement>('.walker')!
    const sky = document.querySelector<HTMLElement>('.sky')!
    const ridge = document.querySelector<SVGGElement>('.far')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) {
            target.classList.add('shown')
            reveal.unobserve(target)
          }
        }
      },
      { rootMargin: '0px 0px -6%' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('awaiting')
      reveal.observe(el)
    })

    let frame = 0,
      lastY = window.scrollY
    function draw() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const maximum = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      const current = sections.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.35).pop()
      setActive(y >= maximum - 2 ? 'kontak' : current?.id || 'beranda')
      if (!reduced.matches) {
        const heroHeight = sections[0].offsetHeight
        const start = heroHeight * 0.42
        const travel = Math.max(0, Math.min(1, (y - start) / (maximum - start)))
        walker.classList.toggle('entered', y > start)
        if (Math.abs(y - lastY) > 0.1) walker.classList.toggle('back', y < lastY)
        const distance = travel * (innerWidth - walker.offsetWidth - 16)
        walker.style.transform = 'translate3d(' + (distance + 8) + 'px,0,0)'
        // Each stride and bob is tied to distance, so pausing scroll freezes the gait.
        walker.style.setProperty('--step', Math.sin(distance * 0.13) * 23 + 'deg')
        walker.style.setProperty('--lift', -Math.abs(Math.sin(distance * 0.13)) * 4 + 'px')
        lastY = y
        if (y <= heroHeight + 100) {
          sky.style.setProperty('--scroll', String(y))
          ridge.style.transform = 'translateY(' + y * 0.09 + 'px)'
        }
      } else {
        sky.style.removeProperty('--scroll')
        ridge.style.removeProperty('transform')
      }
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    draw()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    reduced.addEventListener('change', queue)
    return () => {
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
      reduced.removeEventListener('change', queue)
      cancelAnimationFrame(frame)
      reveal.disconnect()
    }
  }, [])
  return active
}
