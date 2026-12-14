import React from 'react'
import { useNavigate } from 'react-router-dom'
import TestimonialGallery from '../components/TestimonialGallery'
import productImage from '../assets/Produtos/combovelmoblack.jpg'
import priceGlyphImage from '../assets/Produtos/file_000000004f3c820e826c84ffe787e1d6~4.jpg'

const ComboVelmoBlack: React.FC = () => {
  const navigate = useNavigate()

  const offers = [
    { label: 'Comprar oferta 1 — R$ 491,40', href: 'https://pay.hest.com.br/bd533e91-b2dd-4a41-847f-95520fe5279d', className: 'left-[42%] top-[76.5%] h-[7.5%] w-[14.5%]' },
    { label: 'Comprar Combo — 3 Velmo Black Morango + 3 Velmo Black Caps — R$ 491,40', href: 'https://pay.hest.com.br/320579e7-af9b-4c3d-b835-ee53979bc58c', className: 'left-[56%] top-[76.5%] h-[7.5%] w-[16%]' },
    { label: 'Comprar Combo — 6 Velmo Black Morango + 6 Velmo Black Tangerina — R$ 881,70', href: 'https://pay.hest.com.br/a35c23fd-c53c-49b7-99e4-ee18bd9d5c98', className: 'left-[79%] top-[76.5%] h-[8.8%] w-[17%]' },
  ]

  return (
    <main className="w-full bg-[#f3f8f3]">
      <section className="w-full px-4 py-8 sm:px-6 md:py-12">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_18px_55px_rgba(15,91,82,0.12)]">
            <img src={productImage} alt="Combo Velmo Black Drink — opções e preços" className="block h-auto w-full object-contain" draggable={false} />
            {/* Atualiza somente os algarismos dos preços dos três combos,
                usando a tipografia das artes originais. */}
            <svg viewBox="0 0 1536 630" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <svg x="710" y="320" width="24" height="34" viewBox="746 257 22 32" preserveAspectRatio="none" overflow="hidden">
                <image href={priceGlyphImage} width="1536" height="633" />
              </svg>
              <svg x="762" y="333" width="14" height="21" viewBox="685 320 25 34" preserveAspectRatio="none" overflow="hidden">
                <image href={productImage} width="1536" height="630" />
              </svg>
              <svg x="1003" y="320" width="24" height="34" viewBox="746 257 22 32" preserveAspectRatio="none" overflow="hidden">
                <image href={priceGlyphImage} width="1536" height="633" />
              </svg>
              <svg x="1055" y="333" width="14" height="21" viewBox="685 320 25 34" preserveAspectRatio="none" overflow="hidden">
                <image href={productImage} width="1536" height="630" />
              </svg>
              <svg x="1313" y="320" width="23" height="34" viewBox="1289 320 23 34" overflow="hidden">
                <image href={productImage} width="1536" height="630" />
              </svg>
              <svg x="1364" y="333" width="14" height="21" viewBox="1400 333 14 21" overflow="hidden">
                <image href={productImage} width="1536" height="630" />
              </svg>
              <path d="M1365.5 336 H1376.5 V338.7 L1370.5 351.6 H1367 L1373 339 H1365.5 Z" fill="#104b35" />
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
      <TestimonialGallery brand="velmora" videoIndexes={[3, 9]} />
    </main>
  )
}

export default ComboVelmoBlack
