// Simple mock data for user progress
// In a real app, this would be in a database.
// For this prototype, we'll use a local object that mimics a database.

export interface UserProgress {
  level: number;
  xp: number;
  nextLevelXp: number;
  badges: string[];
  tasksCompleted: number;
  streak: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  badgeReward?: string;
  isCompleted: boolean;
  type: 'personal' | 'community';
}

const userProgress: UserProgress = {
  level: 1,
  xp: 0,
  nextLevelXp: 100,
  badges: ['Early Bird'],
  tasksCompleted: 0,
  streak: 1,
};

const tasks: Task[] = [
  { id: '1', title: 'Daily Devotion', description: 'Read a chapter of the Bible today.', xpReward: 20, isCompleted: false, type: 'personal' },
  { id: '2', title: 'Prayer Session', description: 'Spend 10 minutes in focused prayer.', xpReward: 15, isCompleted: false, type: 'personal' },
  { id: '3', title: 'Encourage a Brother', description: 'Send a message of encouragement to someone.', xpReward: 30, badgeReward: 'Encourager', isCompleted: false, type: 'personal' },
  { id: 'c1', title: 'Global Fasting Day', description: 'Join the community in a day of fasting.', xpReward: 100, badgeReward: 'Faith Warrior', isCompleted: false, type: 'community' },
];

export const getProgress = () => userProgress;

export const updateProgress = (xp: number, badge?: string) => {
  userProgress.xp += xp;
  userProgress.tasksCompleted += 1;

  if (badge && !userProgress.badges.includes(badge)) {
    userProgress.badges.push(badge);
  }

  // Level up logic
  if (userProgress.xp >= userProgress.nextLevelXp) {
    userProgress.level += 1;
    userProgress.xp -= userProgress.nextLevelXp;
    userProgress.nextLevelXp = Math.floor(userProgress.nextLevelXp * 1.5);
  }

  return userProgress;
};

export const getTasks = () => tasks;

export const completeTask = (id: string) => {
  const task = tasks.find(t => t.id === id);
  if (task && !task.isCompleted) {
    task.isCompleted = true;
    updateProgress(task.xpReward, task.badgeReward);
    return true;
  }
  return false;
};
