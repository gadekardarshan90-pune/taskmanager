import { TaskCard } from './TaskCard';
import type { Task } from '@/pages/Index';

interface TaskListProps {
  tasks: Task[];
  onTaskUpdate: (task: Task) => void;
  onTaskDelete: (taskId: string) => void;
  onTaskToggle: (taskId: string) => void;
  onTaskEdit: (task: Task) => void;
}

export const TaskList = ({
  tasks,
  onTaskUpdate,
  onTaskDelete,
  onTaskToggle,
  onTaskEdit,
}: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="glass-surface rounded-xl p-12 text-center shadow-glass">
        <div className="gradient-accent rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          <span className="text-2xl">🎯</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">No tasks yet</h3>
        <p className="text-muted-foreground">
          Create your first task to get started with TaskFlow Pro
        </p>
      </div>
    );
  }

  // Only show pending tasks on main page
  const pendingTasks = tasks.filter(task => !task.completed);

  return (
    <div className="space-y-6">
      {/* Pending Tasks */}
      {pendingTasks.length > 0 && (
        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <span className="w-2 h-2 rounded-full bg-primary mr-3"></span>
            Active Tasks ({pendingTasks.length})
          </h2>
          <div className="space-y-3">
            {pendingTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onUpdate={onTaskUpdate}
                onDelete={onTaskDelete}
                onToggle={onTaskToggle}
                onEdit={onTaskEdit}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};