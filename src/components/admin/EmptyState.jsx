import { clsx } from 'clsx'

const illustrations = {
  clients: (
    <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto text-marrom-200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="70" r="30" stroke="currentColor" strokeWidth="2"/>
      <path d="M100 130 C100 130 50 170 50 200" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M100 130 C100 130 150 170 150 200" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="180" cy="85" r="20" stroke="currentColor" strokeWidth="1.5" opacity="0.5"/>
      <path d="M180 135 C180 135 140 165 140 190" stroke="currentColor" strokeWidth="1.5" opacity="0.5" strokeLinecap="round"/>
      <path d="M180 135 C180 135 220 165 220 190" stroke="currentColor" strokeWidth="1.5" opacity="0.5" strokeLinecap="round"/>
      <circle cx="30" cy="95" r="15" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
      <circle cx="100" cy="150" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
    </svg>
  ),
  rewards: (
    <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto text-amber-200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 30 L120 85 L180 90 L135 125 L150 180 L100 150 L50 180 L70 125 L20 90 L80 85 Z" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.1"/>
      <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
      <path d="M70 85 L85 95 L110 75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  products: (
    <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto text-verde-200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="50" y="80" width="100" height="90" rx="8" stroke="currentColor" strokeWidth="2"/>
      <path d="M65 120 L90 95 L115 110" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="100" cy="60" r="25" stroke="currentColor" strokeWidth="2"/>
      <path d="M85 55 L95 65 L115 45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="65" y="135" width="70" height="8" rx="2" fill="currentColor" opacity="0.2"/>
    </svg>
  ),
  orders: (
    <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto text-blue-200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="50" width="120" height="100" rx="8" stroke="currentColor" strokeWidth="2"/>
      <line x1="40" y1="85" x2="160" y2="85" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5,5"/>
      <line x1="40" y1="115" x2="160" y2="115" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5,5"/>
      <circle cx="100" cy="145" r="15" stroke="currentColor" strokeWidth="2"/>
      <path d="M90 140 L100 150 L115 130" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="80" y="170" width="40" height="6" rx="2" fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  search: (
    <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto text-marrom-200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="85" r="45" stroke="currentColor" strokeWidth="3"/>
      <path d="M135 135 L165 165" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      <path d="M70 75 L90 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M130 75 L150 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  default: (
    <svg viewBox="0 0 200 200" className="w-32 h-32 mx-auto text-marrom-200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="50" width="120" height="100" rx="12" stroke="currentColor" strokeWidth="2" strokeDasharray="10,5"/>
      <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
      <path d="M90 95 L100 105 L115 85" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
}

export function EmptyState({ 
  variant = 'default', 
  title = 'Nenhum item encontrado', 
  description = 'Comece adicionando seu primeiro item.',
  action,
  className 
}) {
  const Illustration = illustrations[variant] || illustrations.default

  return (
    <div className={clsx('flex flex-col items-center justify-center p-12 text-center', className)}>
      <div className="mb-6 animate-fade-in">
        {Illustration}
      </div>
      <h3 className="font-display text-lg font-medium text-marrom-900 mb-2">
        {title}
      </h3>
      <p className="text-marrom-500 mb-6 max-w-sm">
        {description}
      </p>
      {action && (
        <div className="animate-slide-in">
          {action}
        </div>
      )}
    </div>
  )
}