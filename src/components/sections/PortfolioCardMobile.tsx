import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { PortfolioItem } from '@/types/portfolio';

export function PortfolioCardMobile({ item }: { item: PortfolioItem }) {
  const handleCardClick = () => {
    window.open(item.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card 
      className="w-[21rem] h-auto p-4 flex flex-col items-center gap-3 bg-card rounded-[2rem] border-0 overflow-hidden shadow-md mb-4 cursor-pointer hover:shadow-lg transition-shadow duration-300"
      onClick={handleCardClick}
    >
      {/* 1. Obrazek */}
      <div className="relative w-full h-[16rem] rounded-[1rem] overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          style={{ objectFit: 'cover' }}
          className="rounded-md"
        />
      </div>
      {/* 2. Tytuł */}
      <div className="w-full">
        <h3 className="w-full h-auto text-lg font-semibold text-card-foreground">{item.title}</h3>
      </div>
      {/* 3. Opis */}
      <div className="w-full h-auto">
        <h4 className="h4-mobile w-full text-muted-foreground">{item.description}</h4>
      </div>
    </Card>
  );
}
