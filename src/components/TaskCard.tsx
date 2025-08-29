import { useState } from 'react';
import { Calendar, CheckCircle2, Circle, Edit3, MoreVertical, Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Task, Subtask } from '@/pages/Index';

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggle: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

export const TaskCard = ({ task, onUpdate, onDelete, onToggle, onEdit }: TaskCardProps) => {
  const [showSubtasks, setShowSubtasks] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [isAddingSubtask, setIsAddingSubtask] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'muted';
      default: return 'muted';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  const completedSubtasks = task.subtasks?.filter(st => st.completed).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;
  const progress = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  const addSubtask = () => {
    if (newSubtaskTitle.trim()) {
      const newSubtask: Subtask = {
        id: Date.now().toString(),
        title: newSubtaskTitle.trim(),
        completed: false,
      };

      const updatedTask = {
        ...task,
        subtasks: [...(task.subtasks || []), newSubtask],
      };

      onUpdate(updatedTask);
      setNewSubtaskTitle('');
      setIsAddingSubtask(false);
    }
  };

  const toggleSubtask = (subtaskId: string) => {
    const updatedSubtasks = task.subtasks?.map(st =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );

    onUpdate({ ...task, subtasks: updatedSubtasks });
  };

  const deleteSubtask = (subtaskId: string) => {
    const updatedSubtasks = task.subtasks?.filter(st => st.id !== subtaskId);
    onUpdate({ ...task, subtasks: updatedSubtasks });
  };

  return (
    <div className={`glass rounded-xl p-4 shadow-glass transition-smooth ${
      task.completed ? 'opacity-70' : ''
    } ${isOverdue ? 'ring-1 ring-destructive/30' : ''}`}>
      <div className="flex items-start space-x-3">
        <button
          onClick={() => onToggle(task.id)}
          className="mt-1 transition-smooth hover:scale-110"
        >
          {task.completed ? (
            <CheckCircle2 className="h-5 w-5 text-success" />
          ) : (
            <Circle className="h-5 w-5 text-muted-foreground hover:text-primary" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
              {task.title}
            </h3>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 glass">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass border-glass-border backdrop-blur-xl">
                <DropdownMenuItem onClick={() => onEdit(task)} className="hover:glass-surface">
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onDelete(task.id)}
                  className="text-destructive hover:glass-surface"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {task.description && (
            <p className={`text-sm mb-3 ${task.completed ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
              {task.description}
            </p>
          )}

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className={`bg-${getPriorityColor(task.priority)} text-xs`}>
                {task.priority}
              </Badge>
              
              {task.dueDate && (
                <Badge variant="outline" className={`text-xs ${isOverdue ? 'border-destructive text-destructive' : ''}`}>
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(task.dueDate)}
                </Badge>
              )}
            </div>
          </div>

          {/* Progress Bar for Subtasks */}
          {totalSubtasks > 0 && (
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{completedSubtasks}/{totalSubtasks}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="gradient-primary h-2 rounded-full transition-smooth" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Subtasks */}
          {(task.subtasks && task.subtasks.length > 0) || isAddingSubtask ? (
            <div className="space-y-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSubtasks(!showSubtasks)}
                className="h-6 p-0 text-xs text-muted-foreground hover:text-foreground"
              >
                {showSubtasks ? <Minus className="h-3 w-3 mr-1" /> : <Plus className="h-3 w-3 mr-1" />}
                {totalSubtasks} subtask{totalSubtasks !== 1 ? 's' : ''}
              </Button>

              {showSubtasks && (
                <div className="ml-4 space-y-2">
                  {task.subtasks?.map(subtask => (
                    <div key={subtask.id} className="flex items-center space-x-2">
                      <Checkbox
                        checked={subtask.completed}
                        onCheckedChange={() => toggleSubtask(subtask.id)}
                      />
                      <span className={`text-sm flex-1 ${subtask.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {subtask.title}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteSubtask(subtask.id)}
                        className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}

                  {isAddingSubtask ? (
                    <div className="flex items-center space-x-2">
                      <Input
                        value={newSubtaskTitle}
                        onChange={(e) => setNewSubtaskTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') addSubtask();
                          if (e.key === 'Escape') setIsAddingSubtask(false);
                        }}
                        placeholder="Add subtask..."
                        className="glass border-0 text-sm h-8"
                        autoFocus
                      />
                      <Button size="sm" onClick={addSubtask} className="h-8 gradient-primary">
                        Add
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsAddingSubtask(true)}
                      className="h-6 p-0 text-xs text-primary hover:text-primary-glow"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add subtask
                    </Button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAddingSubtask(true)}
              className="h-6 p-0 text-xs text-primary hover:text-primary-glow"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add subtask
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};