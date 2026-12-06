'use client'

interface SearchOverlayProps {
  onClose: () => void
}

export default function SearchOverlay({ onClose }: SearchOverlayProps) {
  return (
    <div
      aria-hidden="true"
      onPointerDown={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 z-40 bg-surface/40 backdrop-blur-sm transition-opacity duration-150 motion-reduce:transition-none"
    />
  )
}
