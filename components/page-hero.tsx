interface PageHeroProps {
  title: string
  subtitle?: string // Added optional subtitle prop
  className?: string
}

export function PageHero({ title, subtitle, className = "" }: PageHeroProps) {
  return (
    <div
      className={`relative bg-red-600 bg-cover bg-center ${className}`}
      style={{
        backgroundImage: "url('/images/pizza-pattern-bg.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-white tracking-wider">{title}</h1>
        {subtitle && <p className="text-lg md:text-xl text-white mt-4 font-medium max-w-3xl mx-auto">{subtitle}</p>}
      </div>

      {/* Wave divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-full">
        <svg viewBox="0 0 1200 120" className="w-full h-24" preserveAspectRatio="none">
          <defs>
            <pattern id="heroPattern" x="0" y="0" width="100%" height="100%" patternUnits="userSpaceOnUse">
              <image
                href="/images/pizza-pattern-bg.jpg"
                x="0"
                y="0"
                width="1200"
                height="120"
                preserveAspectRatio="xMidYMid slice"
              />
            </pattern>
          </defs>
          <path d="M0,40 Q300,0 600,40 T1200,40 L1200,0 L0,0 Z" fill="url(#heroPattern)" />
        </svg>
      </div>
    </div>
  )
}
