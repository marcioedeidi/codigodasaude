import React from 'react'
import { useNavigate } from 'react-router-dom'
import TestimonialGallery from '../components/TestimonialGallery'
import productImage from '../assets/Produtos/file_000000004f3c820e826c84ffe787e1d6~4.jpg'

const VelmoBlackDrink: React.FC = () => {
  const navigate = useNavigate()

  const offers = [
    { label: 'Comprar Velmo Black — R$ 209,90', href: 'https://pay.hest.com.br/39ff9602-35fc-4907-bf20-404a05daba13', className: 'left-[40.5%] top-[67.5%] h-[7.5%] w-[14.5%]' },
    { label: 'Comprar Velmo Black 6 unidades — R$ 491,80', href: 'https://pay.hest.com.br/2bcc7585-e7bf-49d2-87a9-e758482a59f9', className: 'left-[56%] top-[67.5%] h-[7.5%] w-[18.5%]' },
    { label: 'Comprar Velmo Black 12 Meses — R$ 851,80', href: 'https://pay.hest.com.br/595c4946-e0a9-4226-ad29-45c41223c55c', className: 'left-[80%] top-[67.5%] h-[7.5%] w-[16%]' },
  ]

  return (
    <main className="w-full bg-[#f3f8f3]">
      <section className="w-full px-4 py-8 sm:px-6 md:py-12">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_18px_55px_rgba(15,91,82,0.12)]">
            <img src={productImage} alt="Velmo Black Drink — opções e preços" className="block h-auto w-full object-contain" draggable={false} />
            {/* Corrige apenas os algarismos do preço do combo 3+3, reutilizando
                a tipografia da própria arte original e mantendo os links intactos. */}
            <svg viewBox="0 0 1536 633" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <svg x="1019" y="257" width="22" height="32" viewBox="746 257 22 32" overflow="hidden">
                <image href={productImage} width="1536" height="633" />
              </svg>
              <svg x="1066" y="268" width="14" height="21" viewBox="1387 268 14 21" overflow="hidden">
                <image href={productImage} width="1536" height="633" />
              </svg>
            </svg>
            <div className="pointer-events-none absolute inset-0 z-10 h-full w-full">
              {offers.map((offer) => (
                <a key={offer.href} href={offer.href} target="_blank" rel="noopener noreferrer" aria-label={offer.label} className={`pointer-events-auto absolute cursor-pointer ${offer.className}`} />
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <button type="button" onClick={() => navigate('/produtos')} className="rounded-2xl border-2 border-[#07534c] px-7 py-3 font-bold text-[#07534c] transition hover:-translate-y-0.5">← Voltar para produtos</button>
          </div>
        </div>
      </section>
      <TestimonialGallery brand="velmora" videoIndexes={[2, 4, 8]} />
    </main>
  )
}

export default VelmoBlackDrink
