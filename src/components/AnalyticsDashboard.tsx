import { useMemo } from 'react';
import { Calendar, TrendingUp, Target, Clock, Award } from 'lucide-react';
import type { Task, Category } from '@/pages/Index';

interface AnalyticsDashboardProps {
  tasks: Task[];
  categories: Category[];
}

export const AnalyticsDashboard = ({ tasks, categories }: AnalyticsDashboardProps) => {
  const analytics = useMemo(() => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const completed = tasks.filter(task => task.completed);
    const pending = tasks.filter(task => !task.completed);
    const overdue = tasks.filter(task => 
      !task.completed && task.dueDate && new Date(task.dueDate) < now
    );

    const thisWeekCompleted = completed.filter(task =>
      task.completedAt && new Date(task.completedAt) >= weekAgo
    );

    const thisMonthCompleted = completed.filter(task =>
      task.completedAt && new Date(task.completedAt) >= monthAgo
    );

    // Category breakdown
    const categoryStats = categories.map(category => {
      const categoryTasks = tasks.filter(task => task.category === category.id);
      const categoryCompleted = categoryTasks.filter(task => task.completed);
      
      return {
        ...category,
        total: categoryTasks.length,
        completed: categoryCompleted.length,
        completionRate: categoryTasks.length > 0 
          ? Math.round((categoryCompleted.length / categoryTasks.length) * 100)
          : 0
      };
    }).filter(category => category.total > 0);

    // Priority breakdown
    const priorities = ['high', 'medium', 'low'] as const;
    const priorityStats = priorities.map(priority => {
      const priorityTasks = tasks.filter(task => task.priority === priority);
      const priorityCompleted = priorityTasks.filter(task => task.completed);
      
      return {
        priority,
        total: priorityTasks.length,
        completed: priorityCompleted.length,
        completionRate: priorityTasks.length > 0 
          ? Math.round((priorityCompleted.length / priorityTasks.length) * 100)
          : 0
      };
    }).filter(stat => stat.total > 0);

    // Streak calculation
    let currentStreak = 0;
    const today = now.toDateString();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toDateString();
    
    const hasCompletedToday = completed.some(task =>
      task.completedAt && new Date(task.completedAt).toDateString() === today
    );
    
    if (hasCompletedToday) {
      currentStreak = 1;
      // Check previous days
      for (let i = 1; i < 30; i++) {
        const checkDate = new Date(now.getTime() - i * 24 * 60 * 60 * 1000).toDateString();
        const hasCompletedThatDay = completed.some(task =>
          task.completedAt && new Date(task.completedAt).toDateString() === checkDate
        );
        if (hasCompletedThatDay) {
          currentStreak = i + 1;
        } else {
          break;
        }
      }
    }

    return {
      total: tasks.length,
      completed: completed.length,
      pending: pending.length,
      overdue: overdue.length,
      thisWeekCompleted: thisWeekCompleted.length,
      thisMonthCompleted: thisMonthCompleted.length,
      completionRate: tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0,
      categoryStats,
      priorityStats,
      currentStreak,
    };
  }, [tasks, categories]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-muted-foreground">Track your productivity and progress</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <div className="flex items-center justify-between mb-4">
            <Target className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">{analytics.completionRate}%</span>
          </div>
          <h3 className="font-semibold mb-1">Completion Rate</h3>
          <p className="text-sm text-muted-foreground">
            {analytics.completed} of {analytics.total} tasks
          </p>
        </div>

        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="h-8 w-8 text-success" />
            <span className="text-2xl font-bold">{analytics.thisWeekCompleted}</span>
          </div>
          <h3 className="font-semibold mb-1">This Week</h3>
          <p className="text-sm text-muted-foreground">Tasks completed</p>
        </div>

        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="h-8 w-8 text-warning" />
            <span className="text-2xl font-bold">{analytics.thisMonthCompleted}</span>
          </div>
          <h3 className="font-semibold mb-1">This Month</h3>
          <p className="text-sm text-muted-foreground">Tasks completed</p>
        </div>

        <div className="glass-surface rounded-xl p-6 shadow-glass">
          <div className="flex items-center justify-between mb-4">
            <Award className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold">{analytics.currentStreak}</span>
          </div>
          <h3 className="font-semibold mb-1">Current Streak</h3>
          <p className="text-sm text-muted-foreground">Days with completed tasks</p>
        </div>
      </div>

      {/* Category Performance */}
      <div className="glass-surface rounded-xl p-6 shadow-glass">
        <h2 className="text-xl font-semibold mb-4">Category Performance</h2>
        <div className="space-y-4">
          {analytics.categoryStats.map(category => (
            <div key={category.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${category.color}`} />
                  <span className="font-medium">{category.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold">{category.completionRate}%</span>
                  <p className="text-xs text-muted-foreground">
                    {category.completed}/{category.total} tasks
                  </p>
                </div>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="gradient-primary h-2 rounded-full transition-smooth" 
                  style={{ width: `${category.completionRate}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="glass-surface rounded-xl p-6 shadow-glass">
        <h2 className="text-xl font-semibold mb-4">Priority Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analytics.priorityStats.map(stat => (
            <div key={stat.priority} className="glass rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium capitalize">{stat.priority} Priority</span>
                <span className="text-sm text-muted-foreground">
                  {stat.completed}/{stat.total}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-smooth ${
                    stat.priority === 'high' ? 'bg-destructive' :
                    stat.priority === 'medium' ? 'bg-warning' : 'bg-muted'
                  }`}
                  style={{ width: `${stat.completionRate}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {stat.completionRate}% completed
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-surface rounded-xl p-6 shadow-glass">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        {analytics.overdue > 0 && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-destructive" />
              <span className="font-medium text-destructive">
                {analytics.overdue} overdue task{analytics.overdue !== 1 ? 's' : ''}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Review and update your deadlines
            </p>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{analytics.completed}</div>
            <p className="text-sm text-muted-foreground">Completed</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{analytics.pending}</div>
            <p className="text-sm text-muted-foreground">Pending</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-destructive">{analytics.overdue}</div>
            <p className="text-sm text-muted-foreground">Overdue</p>
          </div>
        </div>
      </div>
    </div>
  );
};