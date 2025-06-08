"use client";

import { motion } from 'framer-motion';
import { PortfolioCardMobile } from './PortfolioCardMobile';
import { PortfolioCardDesktop } from './PortfolioCardDesktop';
import { useMediaQuery } from 'react-responsive';
import portfolioItemsData from '@/data/portfolioItems.json';
import { PortfolioItem } from '@/types/portfolio';
import { useState } from 'react';
import Image from 'next/image';

const portfolioItems = portfolioItemsData as PortfolioItem[];

const cardVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: (i: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			delay: i * 0.1,
			duration: 0.5,
			ease: 'easeInOut',
		},
	}),
};

export function PortfolioSection() {
	const isMobile = useMediaQuery({ maxWidth: 767 });
	const [activeFilter, setActiveFilter] = useState<string>('najlepsze');

	// Filtry dostępne
	const filters = [
		{ id: 'najlepsze', label: 'Najlepsze' },
		{ id: 'grafika', label: 'Grafika' },
		{ id: 'animacja', label: 'Animacje' },
		{ id: 'video', label: 'Video' }
	];

	// Filtrowanie projektów
	const filteredItems = activeFilter === 'najlepsze' 
		? portfolioItems 
		: portfolioItems.filter(item => item.category === activeFilter);

	// Grupowanie po kategorii dla mobile
	const grouped = portfolioItems.reduce(
		(acc, item) => {
			const cat = item.category || 'inne';
			if (!acc[cat]) acc[cat] = [];
			acc[cat].push(item);
			return acc;
		},
		{} as Record<string, typeof portfolioItems>
	);

	if (isMobile) {
		return (
			<section id="portfolio" className="py-20 bg-background">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					{/* SVG Portfolio Header - Mobile */}
					<motion.div
						className="mb-16"
						initial={{ opacity: 0, y: -20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
					>
						<div className="flex justify-start">
							<img 
								src="/assets/PORTFOLIO NAPIS.svg" 
								alt="Portfolio"
								className="h-16 w-auto"
							/>
						</div>
					</motion.div>
					<div className="flex flex-col gap-12">
						{Object.entries(grouped).map(([category, items]) => (
							<div key={category}>
								<h3 className="text-2xl font-bold mb-4 capitalize">
									{category}
								</h3>
								<div className="flex gap-4 overflow-x-auto pb-2 -mx-4">
									{items.map((item) => (
										<div className="shrink-0">
											<PortfolioCardMobile key={item.id} item={item} />
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</section>
		);
	}

	return (
		<section id="portfolio" className="py-20 bg-background">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header with SVG and Filters - Left Aligned */}
				<div className="flex flex-col items-start mb-16">
					{/* SVG Portfolio Header - Desktop */}
					<motion.div
						className="mb-8"
						initial={{ opacity: 0, y: -20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
					>
						<img 
							src="/assets/PORTFOLIO NAPIS.svg" 
							alt="Portfolio"
							className="h-20 lg:h-24 w-auto"
						/>
					</motion.div>

					{/* Filtry - Left Aligned */}
					<motion.div 
						className="flex gap-6"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5, delay: 0.2 }}
					>
						{filters.map((filter) => (
							<button
								key={filter.id}
								onClick={() => setActiveFilter(filter.id)}
								className={`relative px-6 py-2 text-lg font-medium transition-all duration-300 hover:text-primary ${
									activeFilter === filter.id
										? 'text-primary'
										: 'text-muted-foreground'
								}`}
							>
								{filter.label}
								{activeFilter === filter.id && (
									<motion.div
										className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
										layoutId="activeFilter"
										transition={{ type: "spring", stiffness: 300, damping: 30 }}
									/>
								)}
							</button>
						))}
					</motion.div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
					{filteredItems.map((item, index) => (
						<motion.div
							key={item.id}
							custom={index}
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true, amount: 0.2 }}
							variants={cardVariants}
							layout
						>
							<PortfolioCardDesktop item={item} />
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
