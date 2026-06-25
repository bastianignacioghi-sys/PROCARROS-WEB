import React from "react";

export function CarroYeguaIcon({ size = 24, className = "", ...props }: { size?: number; className?: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      {/* Ruedas */}
      <circle cx="6" cy="20" r="2" />
      <circle cx="18" cy="20" r="2" />
      {/* Postes */}
      <path d="M6 20 L6 8" />
      <path d="M18 20 L18 8" />
      {/* Plataforma */}
      <path d="M6 14 L18 14" />
      {/* Manubrio */}
      <path d="M6 8 L6 4" />
      <path d="M4 4 L8 4" />
    </svg>
  );
}

export function RuedaIndustrialIcon({ size = 24, className = "", ...props }: { size?: number; className?: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      {/* Aro exterior */}
      <circle cx="12" cy="12" r="9" />
      {/* Llanta */}
      <circle cx="12" cy="12" r="4" />
      {/* Eje */}
      <circle cx="12" cy="12" r="1" />
      {/* Rayos */}
      <path d="M12 3 L12 8" />
      <path d="M12 16 L12 21" />
      <path d="M3 12 L8 12" />
      <path d="M16 12 L21 12" />
    </svg>
  );
}

export function MaquinariaIcon({ size = 24, className = "", ...props }: { size?: number; className?: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      {/* Ruedas */}
      <circle cx="6" cy="20" r="2" />
      <circle cx="18" cy="20" r="2" />
      {/* Base / plataforma */}
      <path d="M4 20 L20 20" />
      {/* Mástil vertical */}
      <path d="M16 20 L16 6" />
      {/* Horquilla */}
      <path d="M16 6 L8 6" />
      <path d="M8 6 L8 12" />
      {/* Carga / caja */}
      <rect x="4" y="8" width="8" height="5" rx="1" />
    </svg>
  );
}

export function EscaleraIcon({ size = 24, className = "", ...props }: { size?: number; className?: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      {/* Soportes inclinados */}
      <path d="M4 20 L8 4" />
      <path d="M20 20 L16 4" />
      {/* Peldanos */}
      <path d="M5 16 L19 16" />
      <path d="M6 12 L18 12" />
      <path d="M7 8 L17 8" />
    </svg>
  );
}
