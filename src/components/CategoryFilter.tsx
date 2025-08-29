import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Category } from '@/pages/Index';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
}

export const CategoryFilter = ({
  categories,
  selectedCategory,
  onCategorySelect,
}: CategoryFilterProps) => {
  return (
    <div className="flex items-center space-x-2">
      <Filter className="h-4 w-4 text-muted-foreground" />
      <Select value={selectedCategory} onValueChange={onCategorySelect}>
        <SelectTrigger className="glass border-0 w-[180px]">
          <SelectValue placeholder="Filter by category" />
        </SelectTrigger>
        <SelectContent className="glass border-glass-border backdrop-blur-xl">
          <SelectItem value="all">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-primary mr-2" />
              All Categories
            </div>
          </SelectItem>
          {categories.map(category => (
            <SelectItem key={category.id} value={category.id}>
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full ${category.color} mr-2`} />
                  {category.name}
                </div>
                {category.count > 0 && (
                  <span className="text-xs text-muted-foreground ml-2">
                    {category.count}
                  </span>
                )}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};