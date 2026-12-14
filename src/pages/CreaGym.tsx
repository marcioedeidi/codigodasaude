import React from 'react'
import productImage from '../assets/Produtos/creagym.jpg'

const CreaGym: React.FC = () => {
  return (
    <main className="w-full bg-[#f3f8f3]">
      <section className="w-full px-4 py-8 sm:px-6 md:py-12">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_18px_55px_rgba(15,91,82,0.12)]">
            <img src={productImage} alt="CreaGym" className="block h-auto w-full object-contain" draggable={false} />

            {/* Corrige somente o preço impresso do combo de 6 potes. */}
            <svg viewBox="0 0 1536 722" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="creagym-price-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e3e2e0" />
                  <stop offset="100%" stopColor="#e2e6e3" />
                </linearGradient>
              </defs>
              <rect x="1297" y="324" width="139" height="38" fill="url(#creagym-price-bg)" />
              <g fill="#203a35" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
                <text x="1300" y="357" fontSize="24">R$</text>
                <text x="1333" y="357" fontSize="39" textLength="66" lengthAdjust="spacingAndGlyphs">558</text>
                <text x="1399" y="357" fontSize="23" textLength="33" lengthAdjust="spacingAndGlyphs">,90</text>
              </g>
            </svg>
            <div className="absolute inset-0 pointer-events-none">
              <a
                href="https://pay.hest.com.br/8c8359b5-9a06-4786-b363-fe136b6ab25c"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Comprar CreaGym Morango — 1 Mês — R$ 197,00"
                className="absolute left-[51.8%] top-[75.8%] h-[5.2%] w-[10.8%] cursor-pointer pointer-events-auto"
              />

              <a
                href="https://pay.hest.com.br/50707acd-ed93-40b8-af5f-329280ef64a3"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Comprar CreaGym Tangerina — 3 Meses — R$ 417,00"
                className="absolute left-[65.5%] top-[75.8%] h-[5.2%] w-[10.8%] cursor-pointer pointer-events-auto"
              />

              <a
                href="https://pay.hest.com.br/866ba3ea-0ebd-497e-89cc-1653f5459556"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Comprar CreaGym Morango 3+3 — R$ 558,90"
                className="absolute left-[84.1%] top-[75.8%] h-[5.2%] w-[10.8%] cursor-pointer pointer-events-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default CreaGym
