import { useState } from 'react';
import { Search, Calendar, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TaskCard } from './TaskCard';
import type { Task } from '@/pages/Index';

interface TaskHistoryProps {
  tasks: Task[];
  onTaskUpdate: (task: Task) => void;
  onTaskDelete: (taskId: string) => void;
  onTaskToggle: (taskId: string) => void;
  onTaskEdit: (task: Task) => void;
  onClearCompleted: () => void;
}

export const TaskHistory = ({
  tasks,
  onTaskUpdate,
  onTaskDelete,
  onTaskToggle,
  onTaskEdit,
  onClearCompleted,
}: TaskHistoryProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const completedTasks = tasks.filter(task => task.completed);
  
  const filteredTasks = completedTasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (completedTasks.length === 0) {
    return (
      <div className="glass-surface rounded-xl p-12 text-center shadow-glass">
        <div className="gradient-accent rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <span className="text-2xl">📚</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">No completed tasks yet</h3>
        <p className="text-muted-foreground">
          Complete some tasks to see your achievement history
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Task History</h1>
        <p className="text-muted-foreground">Review your completed tasks and achievements</p>
      </div>

      {/* Controls */}
      <div className="glass-surface rounded-xl p-6 shadow-glass">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search completed tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 glass border-0"
            />
          </div>
          
          {completedTasks.length > 0 && (
            <Button
              variant="outline"
              onClick={onClearCompleted}
              className="glass text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Completed
            </Button>
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Total Completed</p>
              <p className="text-2xl font-bold text-success">{completedTasks.length}</p>
            </div>
            <Calendar className="h-8 w-8 text-success" />
          </div>
        </div>

        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">This Week</p>
              <p className="text-2xl font-bold text-primary">
                {completedTasks.filter(task => 
                  task.completedAt && 
                  new Date(task.completedAt) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                ).length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">This Month</p>
              <p className="text-2xl font-bold text-accent">
                {completedTasks.filter(task => 
                  task.completedAt && 
                  new Date(task.completedAt) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                ).length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Completed Tasks */}
      <div className="glass-surface rounded-xl p-6 shadow-glass">
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <span className="w-2 h-2 rounded-full bg-success mr-3"></span>
          Completed Tasks ({filteredTasks.length})
        </h2>
        
        {filteredTasks.length > 0 ? (
          <div className="space-y-3">
            {filteredTasks
              .sort((a, b) => new Date(b.completedAt || '').getTime() - new Date(a.completedAt || '').getTime())
              .map(task => (
                <div key={task.id} className="space-y-2">
                  <TaskCard
                    task={task}
                    onUpdate={onTaskUpdate}
                    onDelete={onTaskDelete}
                    onToggle={onTaskToggle}
                    onEdit={onTaskEdit}
                  />
                  {task.completedAt && (
                    <div className="ml-8 text-xs text-muted-foreground">
                      Completed on {formatDate(task.completedAt)}
                    </div>
                  )}
                </div>
              ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">
            {searchTerm ? 'No completed tasks match your search.' : 'No completed tasks yet.'}
          </p>
        )}
      </div>
    </div>
  );
};