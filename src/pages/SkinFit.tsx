import React from 'react'
import productImage from '../assets/Produtos/skin-fit.jpg'
import TestimonialGallery from '../components/TestimonialGallery'

const offers = [
  {
    label: 'Comprar Skin-Fit Maracujá — 1 Mês — R$ 209,90',
    href: 'https://pay.hest.com.br/acd7ebc5-1e89-4c81-83b9-9e22d16c5b90',
    className: 'left-[48%] top-[73%] h-[5.5%] w-[7.5%]',
  },
  {
    label: 'Comprar Skin-Fit Maracujá — 5 Meses — R$ 461,50',
    href: 'https://pay.hest.com.br/c9132d65-185a-4d91-8028-69270293f68e',
    className: 'left-[61%] top-[73%] h-[5.5%] w-[11%]',
  },
  {
    label: 'Comprar Skin-Fit Maracujá — 12 Meses — R$ 888,90',
    href: 'https://pay.hest.com.br/f9430999-2ed5-45d9-bbe6-9cfe01b459bf',
    className: 'left-[78.5%] top-[73%] h-[5.5%] w-[12%]',
  },
]

const SkinFit: React.FC = () => (
  <main className="w-full bg-[#f3f8f3]">
    <section className="w-full px-4 py-8 sm:px-6 md:py-12">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_18px_55px_rgba(15,91,82,0.12)]">
          <img src={productImage} alt="Skin-Fit" className="block h-auto w-full object-contain" draggable={false} />
          {/* Atualiza somente o preço do combo de 12 potes na arte. */}
          <svg viewBox="0 0 1672 603" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="skinfit-price-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e5e3e1" />
                <stop offset="100%" stopColor="#dfe4e0" />
              </linearGradient>
            </defs>
            <rect x="1402" y="306" width="104" height="36" fill="url(#skinfit-price-bg)" />
            <g fill="#203a35" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
              <text x="1404" y="337" fontSize="36">888</text>
              <text x="1466" y="337" fontSize="23">,90</text>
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
    <TestimonialGallery brand="velmora" videoIndexes={[6, 7]} />
  </main>
)

export default SkinFit
