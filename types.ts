// FIX: Import React to use React.ComponentType.
import React from 'react';

export interface UserSettings {
  quitDate: string | null;
  cigsPerDay: number;
  cigsPerPack: number;
  costPerPack: number;
  goalInDays: number;
  completedTasks: number[];
}

export interface QuitStats {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  moneySaved: number;
  lifeGained: {
    days: number;
    hours: number;
    minutes: number;
  };
  progressPercentage: number;
}

export interface Achievement {
  id: number;
  days: number;
  title: string;
  message: string;
}

export enum Screen {
  Home = 'Home',
  Achievements = 'Achievements',
  Guide = 'Guide',
  Settings = 'Settings',
  Breathing = 'Breathing',
  Tasks = 'Tasks',
}

export interface GuideSection {
    title: string;
    content: string[];
}

export interface DailyTask {
  day: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}