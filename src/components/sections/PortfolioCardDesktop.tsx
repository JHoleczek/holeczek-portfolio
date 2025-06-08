import { Card } from '@/components/ui/card';
import Image from 'next/image';
import { PortfolioItem } from '@/types/portfolio';

export function PortfolioCardDesktop({ item }: { item: PortfolioItem }) {
  const handleCardClick = () => {
    window.open(item.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card 
      className="group relative overflow-hidden shadow-lg transition-all duration-300 h-auto bg-card rounded-[2rem] border-0 cursor-pointer hover:shadow-2xl"
      onClick={handleCardClick}
    >
      <div className="relative w-full h-[250px] overflow-hidden rounded-[2rem]">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          style={{ objectFit: 'cover' }}
          className="transition-all duration-500 group-hover:blur-sm group-hover:scale-110"
        />
        
        {/* Overlay z zaciemnieniem na hover */}
        <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/60" />
        
        {/* Tekst pojawiający się od dołu na hover */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-full opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <h3 className="text-white text-2xl font-bold mb-2 transform translate-y-4 transition-transform duration-500 delay-100 group-hover:translate-y-0">
            {item.title}
          </h3>
          <h4 className="text-white/90 text-base font-medium transform translate-y-4 transition-transform duration-500 delay-200 group-hover:translate-y-0">
            {item.description}
          </h4>
        </div>
      </div>
    </Card>
  );
}
