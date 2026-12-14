import React from 'react'
import TestimonialGallery from '../components/TestimonialGallery'
import productImage from '../assets/Produtos/velmocaps.jpg'

const VelmoCaps: React.FC = () => {
  const offers = [
    { label: 'Comprar Velmo Black — R$ 197,90', href: 'https://pay.hest.com.br/d62ce28b-9144-4fa0-aa8e-6445436abb7f', className: 'left-[40.5%] top-[73%] h-[7.5%] w-[14.5%]' },
    { label: 'Comprar Velmo Black 3+3 — R$ 426,90', href: 'https://pay.hest.com.br/fd79ee12-1c17-4aad-ac57-baeebb818d12', className: 'left-[56%] top-[73%] h-[7.5%] w-[18.5%]' },
    { label: 'Comprar Velmo Black 12 Meses — R$ 697,00', href: 'https://pay.hest.com.br/199937a2-138d-469a-86b1-554f6fb0686c', className: 'left-[80%] top-[73%] h-[7.5%] w-[16%]' },
  ]

  return (
    <main className="w-full bg-[#f3f8f3]">
      <section className="w-full px-4 py-8 sm:px-6 md:py-12">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_18px_55px_rgba(15,91,82,0.12)]">
            <img src={productImage} alt="Velmo Caps" className="block h-auto w-full object-contain" draggable={false} />
            {/* Corrige os centavos da primeira oferta para R$ 197,90,
                reutilizando o algarismo 9 da própria arte. */}
            <svg viewBox="0 0 1529 544" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <svg x="744" y="268" width="15" height="19" viewBox="695 258 23 29" preserveAspectRatio="none" overflow="hidden">
                <image href={productImage} width="1529" height="544" />
              </svg>
              {/* Preço final do combo 3+3, preservando o fundo da arte. */}
              <svg x="966" y="256" width="104" height="34" viewBox="1072 256 104 34" overflow="hidden">
                <image href={productImage} width="1529" height="544" />
              </svg>
              <g fill="#304944" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
                <text x="968" y="285" fontSize="34" textLength="61" lengthAdjust="spacingAndGlyphs">426</text>
                <text x="1029" y="285" fontSize="22" textLength="36" lengthAdjust="spacingAndGlyphs">,90</text>
              </g>
            </svg>
            <div className="pointer-events-none absolute inset-0 z-10 h-full w-full">
              {offers.map((offer) => (
                <a key={offer.href} href={offer.href} target="_blank" rel="noopener noreferrer" aria-label={offer.label} className={`pointer-events-auto absolute cursor-pointer ${offer.className}`} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <TestimonialGallery brand="velmora" videoIndexes={[9]} />
    </main>
  )
}

export default VelmoCaps
