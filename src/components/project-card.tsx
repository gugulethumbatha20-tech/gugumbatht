import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { unsplash_tool } from '../utils/unsplash';
import { useEffect, useState } from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  year: string;
  imageQuery: string;
  onClick: () => void;
}

export function ProjectCard({ title, description, category, year, imageQuery, onClick }: ProjectCardProps) {
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    // This is a placeholder - in real implementation, unsplash_tool would be called
    setImageUrl(`https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop`);
  }, []);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer group"
      onClick={onClick}
    >
      <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <span>{category}</span>
          <span>•</span>
          <span>{year}</span>
        </div>
        
        <h3 className="mb-3 group-hover:text-blue-600 transition-colors">{title}</h3>
        
        <p className="text-gray-600 mb-4">{description}</p>
        
        <div className="flex items-center text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text group-hover:gap-3 gap-2 transition-all">
          <span>View Case Study</span>
          <ArrowRight className="w-5 h-5 text-purple-600" />
        </div>
      </div>
    </motion.div>
  );
}
