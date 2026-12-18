export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/ivy-brain-logo.png"
      alt=""
      className={`logo-mark ${className}`}
    />
  )
}
