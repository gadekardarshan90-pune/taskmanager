import { useState } from 'react';
import { Plus, Trash2, Palette, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { Category } from '@/pages/Index';

interface CategoryManagerProps {
  categories: Category[];
  onAddCategory: (category: Omit<Category, 'id' | 'count'>) => void;
  onDeleteCategory: (categoryId: string) => void;
  tasks: any[]; // To check if category is in use
}

const colorOptions = [
  { name: 'Primary', value: 'bg-primary', preview: 'hsl(var(--primary))' },
  { name: 'Success', value: 'bg-success', preview: 'hsl(var(--success))' },
  { name: 'Warning', value: 'bg-warning', preview: 'hsl(var(--warning))' },
  { name: 'Destructive', value: 'bg-destructive', preview: 'hsl(var(--destructive))' },
  { name: 'Accent', value: 'bg-accent', preview: 'hsl(var(--accent))' },
  { name: 'Muted', value: 'bg-muted', preview: 'hsl(var(--muted))' },
];

export const CategoryManager = ({
  categories,
  onAddCategory,
  onDeleteCategory,
  tasks,
}: CategoryManagerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newCategory, setNewCategory] = useState({
    name: '',
    color: 'bg-primary',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.name.trim()) return;

    onAddCategory({
      name: newCategory.name.trim(),
      color: newCategory.color,
    });

    setNewCategory({ name: '', color: 'bg-primary' });
    setIsOpen(false);
  };

  const canDeleteCategory = (categoryId: string) => {
    return !tasks.some(task => task.category === categoryId);
  };

  const defaultCategories = ['general', 'learning', 'business', 'personal', 'health', 'finance'];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="glass">
          <Palette className="h-4 w-4 mr-2" />
          Manage Categories
        </Button>
      </DialogTrigger>
      
      <DialogContent className="glass-surface border-glass-border backdrop-blur-xl max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Categories</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Add New Category */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="categoryName" className="text-sm font-medium">
                Category Name
              </Label>
              <Input
                id="categoryName"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                placeholder="Enter category name..."
                className="glass border-0 mt-1"
              />
            </div>

            <div>
              <Label className="text-sm font-medium">Color</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {colorOptions.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setNewCategory({ ...newCategory, color: color.value })}
                    className={`flex items-center space-x-2 p-2 rounded-lg border transition-smooth ${
                      newCategory.color === color.value
                        ? 'border-primary bg-primary/10'
                        : 'border-glass-border glass hover:glass-surface'
                    }`}
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: color.preview }}
                    />
                    <span className="text-xs">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              disabled={!newCategory.name.trim()}
              className="w-full gradient-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </form>

          {/* Existing Categories */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Existing Categories</Label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-3 glass rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${category.color}`} />
                    <span className="font-medium">{category.name}</span>
                    <span className="text-xs text-muted-foreground">
                      ({category.count} tasks)
                    </span>
                  </div>
                  
                  {!defaultCategories.includes(category.id) && canDeleteCategory(category.id) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteCategory(category.id)}
                      className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
