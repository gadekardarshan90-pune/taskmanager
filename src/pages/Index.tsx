import { useState, useEffect } from 'react';
import { Plus, Search, Filter, TrendingUp, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TaskList } from '@/components/TaskList';
import { TaskForm } from '@/components/TaskForm';
import { CategoryFilter } from '@/components/CategoryFilter';
import { CategoryManager } from '@/components/CategoryManager';
import { TaskHistory } from '@/components/TaskHistory';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { Header } from '@/components/Header';

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  completed: boolean;
  subtasks?: Subtask[];
  createdAt: string;
  completedAt?: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  count: number;
}

const defaultCategories: Category[] = [
  { id: 'general', name: 'General', color: 'bg-primary', count: 0 },
  { id: 'learning', name: 'Learning', color: 'bg-success', count: 0 },
  { id: 'business', name: 'Business', color: 'bg-warning', count: 0 },
  { id: 'personal', name: 'Personal', color: 'bg-accent', count: 0 },
  { id: 'health', name: 'Health', color: 'bg-destructive', count: 0 },
  { id: 'finance', name: 'Finance', color: 'bg-muted', count: 0 },
];

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentView, setCurrentView] = useState<'tasks' | 'analytics' | 'history'>('tasks');

  // Load tasks and categories from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskflow-tasks');
    const savedCategories = localStorage.getItem('taskflow-categories');
    
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks);
      setTasks(parsedTasks);
      updateCategoryCounts(parsedTasks, savedCategories ? JSON.parse(savedCategories) : defaultCategories);
    }
    
    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
    updateCategoryCounts(tasks, categories);
  }, [tasks]);

  // Save categories to localStorage whenever categories change
  useEffect(() => {
    localStorage.setItem('taskflow-categories', JSON.stringify(categories));
  }, [categories]);

  const updateCategoryCounts = (taskList: Task[], categoryList: Category[]) => {
    const counts = taskList.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const updatedCategories = categoryList.map(category => ({
      ...category,
      count: counts[category.id] || 0
    }));
    
    setCategories(updatedCategories);
  };

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      completed: false,
    };
    setTasks([newTask, ...tasks]);
    setShowTaskForm(false);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
    setEditingTask(null);
    setShowTaskForm(false);
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const toggleTaskComplete = (taskId: string) => {
    setTasks(tasks.map(task =>
      task.id === taskId
        ? {
            ...task,
            completed: !task.completed,
            completedAt: !task.completed ? new Date().toISOString() : undefined
          }
        : task
    ));
  };

  const addCategory = (categoryData: Omit<Category, 'id' | 'count'>) => {
    const newCategory: Category = {
      ...categoryData,
      id: Date.now().toString(),
      count: 0,
    };
    setCategories([...categories, newCategory]);
  };

  const deleteCategory = (categoryId: string) => {
    // Don't allow deletion if category has tasks
    const hasTasksInCategory = tasks.some(task => task.category === categoryId);
    if (hasTasksInCategory) return;
    
    setCategories(categories.filter(category => category.id !== categoryId));
  };

  const clearCompletedTasks = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesCategory = selectedCategory === 'all' || task.category === selectedCategory;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const completedTasks = tasks.filter(task => task.completed).length;
  const overdueTasks = tasks.filter(task => 
    !task.completed && task.dueDate && new Date(task.dueDate) < new Date()
  ).length;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'tasks' ? (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="glass-surface rounded-xl p-6 shadow-glass">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Tasks</p>
                    <p className="text-2xl font-bold">{tasks.length}</p>
                  </div>
                  <Clock className="h-8 w-8 text-primary" />
                </div>
              </div>

              <div className="glass-surface rounded-xl p-6 shadow-glass">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Completed</p>
                    <p className="text-2xl font-bold text-success">{completedTasks}</p>
                  </div>
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
              </div>

              <div className="glass-surface rounded-xl p-6 shadow-glass">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Overdue</p>
                    <p className="text-2xl font-bold text-destructive">{overdueTasks}</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-destructive" />
                </div>
              </div>

              <div className="glass-surface rounded-xl p-6 shadow-glass">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Progress</p>
                    <p className="text-2xl font-bold text-primary">
                      {tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="glass-surface rounded-xl p-6 shadow-glass mb-8">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search tasks..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 glass border-0"
                    />
                  </div>
                  
                  <CategoryFilter
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategorySelect={setSelectedCategory}
                  />
                  
                  <CategoryManager
                    categories={categories}
                    onAddCategory={addCategory}
                    onDeleteCategory={deleteCategory}
                    tasks={tasks}
                  />
                </div>

                <Button
                  onClick={() => setShowTaskForm(true)}
                  className="gradient-primary shadow-glow transition-smooth hover:shadow-glow"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </div>
            </div>

            {/* Task List */}
            <TaskList
              tasks={filteredTasks}
              onTaskUpdate={updateTask}
              onTaskDelete={deleteTask}
              onTaskToggle={toggleTaskComplete}
              onTaskEdit={(task) => {
                setEditingTask(task);
                setShowTaskForm(true);
              }}
            />

            {/* Task Form Modal */}
            {showTaskForm && (
              <TaskForm
                task={editingTask}
                categories={categories}
                onSubmit={editingTask ? updateTask : addTask}
                onCancel={() => {
                  setShowTaskForm(false);
                  setEditingTask(null);
                }}
              />
            )}
          </>
        ) : currentView === 'analytics' ? (
          <AnalyticsDashboard tasks={tasks} categories={categories} />
        ) : (
          <TaskHistory
            tasks={tasks}
            onTaskUpdate={updateTask}
            onTaskDelete={deleteTask}
            onTaskToggle={toggleTaskComplete}
            onTaskEdit={(task) => {
              setEditingTask(task);
              setShowTaskForm(true);
            }}
            onClearCompleted={clearCompletedTasks}
          />
        )}
      </main>
    </div>
  );
};

export default Index;