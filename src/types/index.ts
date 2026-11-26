export type UserRole = 'student' | 'coach' | 'admin';

export type Language = 'ru' | 'en' | 'ka';
export type Theme = 'light' | 'dark';

export type SwimmerLevel = 'beginner' | 'basic' | 'advanced' | 'masters';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl: string;
  studentId?: string; // for parents managing child or self
}

export interface Swimmer {
  id: string;
  name: string;
  birthYear: number;
  level: SwimmerLevel;
  parentName?: string;
  parentPhone?: string;
  membershipId?: string;
  totalDistanceMeters: number;
  completedWorkouts: number;
  personalBests: {
    freestyle50m?: number; // seconds
    freestyle100m?: number;
    breaststroke50m?: number;
    backstroke50m?: number;
    butterfly50m?: number;
  };
  currentGoal: string;
  medicalClearanceDate: string; // YYYY-MM-DD
}

export interface Coach {
  id: string;
  name: string;
  title: string;
  bio: string;
  experienceYears: number;
  specialization: string[];
  photoUrl: string;
  phone: string;
  email: string;
  rating: number;
  totalStudents: number;
}

export interface PoolLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  lengthMeters: 25 | 50;
  lanesCount: number;
  waterTemperature: number; // e.g. 27.5 °C
  depthRange: string; // e.g. "1.4m - 2.2m"
  ozonated: boolean;
  parkingAvailable: boolean;
  phone: string;
  description: string;
  imageUrl: string;
}

export interface TrainingProgram {
  id: string;
  level: SwimmerLevel;
  title: string;
  subtitle: string;
  description: string;
  recommendedWeeks: number;
  milestones: string[];
  drills: {
    id: string;
    title: string;
    description: string;
    targetMeters: number;
    icon: string;
  }[];
}

export interface TrainingSession {
  id: string;
  poolId: string;
  coachId: string;
  level: SwimmerLevel;
  title: string;
  description?: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  laneNumber: number;
  maxParticipants: number;
  bookedStudentIds: string[];
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
}

export interface Booking {
  id: string;
  sessionId: string;
  studentId: string;
  bookingDate: string; // ISO
  status: 'confirmed' | 'cancelled' | 'attended' | 'missed';
  coachNotes?: string;
  drillScores?: {
    techniqueRating: number; // 1-5
    distanceCovered: number; // meters
    effortScore: number; // 1-10
  };
}

export interface MembershipPlan {
  id: string;
  title: string;
  sessionsCount: number; // 0 for unlimited
  validDays: number;
  price: number;
  currency: string;
  popular?: boolean;
  levelTarget?: SwimmerLevel;
  features: string[];
}

export interface UserMembership {
  id: string;
  studentId: string;
  planId: string;
  planTitle: string;
  totalSessions: number;
  remainingSessions: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  status: 'active' | 'expiring_soon' | 'expired';
  pricePaid: number;
  autoRenew: boolean;
}

export interface BluetoothTelemetry {
  connected: boolean;
  deviceName: string;
  deviceType: 'garmin' | 'apple_watch' | 'polar' | 'suunto' | 'miband' | 'generic';
  heartRate: number; // bpm
  cadence: number; // strokes per minute
  swolf: number; // strokes + seconds for 25m/50m
  paceSecondsPer100m: number;
  liveDistanceMeters: number;
  activeCalories: number;
  batteryPercent: number;
  lastSyncTime: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  avatarUrl?: string;
  channel: 'community' | 'coach_direct';
  studentId?: string; // if coach_direct
  text: string;
  timestamp: string; // ISO
  attachmentUrl?: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'schedule' | 'expiry' | 'feedback' | 'system' | 'achievement';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}
