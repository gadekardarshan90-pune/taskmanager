import { BarChart3, CheckSquare, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import taskflowLogo from '@/assets/taskflow-logo.png';

interface HeaderProps {
  currentView: 'tasks' | 'analytics' | 'history';
  onViewChange: (view: 'tasks' | 'analytics' | 'history') => void;
}

export const Header = ({ currentView, onViewChange }: HeaderProps) => {
  return (
    <header className="glass-surface border-b border-glass-border backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="rounded-xl p-1">
              <img 
                src={taskflowLogo} 
                alt="TaskFlow Pro Logo" 
                className="h-8 w-8 object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                TaskFlow Pro
              </h1>
              <p className="text-xs text-muted-foreground">Advanced Task Management</p>
            </div>
          </div>

          <nav className="flex items-center space-x-2">
            <Button
              variant={currentView === 'tasks' ? 'default' : 'ghost'}
              onClick={() => onViewChange('tasks')}
              className={currentView === 'tasks' ? 'gradient-primary shadow-glow' : 'glass'}
            >
              <CheckSquare className="h-4 w-4 mr-2" />
              Tasks
            </Button>
            <Button
              variant={currentView === 'analytics' ? 'default' : 'ghost'}
              onClick={() => onViewChange('analytics')}
              className={currentView === 'analytics' ? 'gradient-primary shadow-glow' : 'glass'}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button
              variant={currentView === 'history' ? 'default' : 'ghost'}
              onClick={() => onViewChange('history')}
              className={currentView === 'history' ? 'gradient-primary shadow-glow' : 'glass'}
            >
              <History className="h-4 w-4 mr-2" />
              History
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};