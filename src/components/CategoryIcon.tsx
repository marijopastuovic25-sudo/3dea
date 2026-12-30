import React from 'react';
import {
  Activity,
  Home,
  Sun,
  Compass,
  Users
} from 'lucide-react';
import type { CategoryId } from '../types';

interface CategoryIconProps {
  category: CategoryId;
  size?: number;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  size = 14,
  className
}) => {
  switch (category) {
    case 'fitness':
      return <Activity size={size} className={className} aria-hidden="true" />;
    case 'home':
      return <Home size={size} className={className} aria-hidden="true" />;
    case 'mindset':
      return <Sun size={size} className={className} aria-hidden="true" />;
    case 'travel':
      return <Compass size={size} className={className} aria-hidden="true" />;
    case 'social':
      return <Users size={size} className={className} aria-hidden="true" />;
  }
};
