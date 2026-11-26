import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Language,
  Theme,
  Swimmer,
  Coach,
  PoolLocation,
  TrainingSession,
  Booking,
  UserMembership,
  MembershipPlan,
  ChatMessage,
  AppNotification,
  BluetoothTelemetry,
} from '../types';
import {
  initialUsers,
  initialSwimmer,
  initialCoaches,
  initialPoolLocations,
  membershipPlans,
  initialUserMembership,
  initialSessions,
  initialBookings,
  initialChatMessages,
  initialNotifications,
} from '../data/mockData';
import { translations } from '../i18n/translations';
import { bluetoothService } from '../services/bluetoothService';

interface AppContextType {
  currentUser: User;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (typeof translations)['ru'];
  activeMotto: string;
  setActiveMotto: (motto: string) => void;

  // Swimmer & Profile
  swimmer: Swimmer;
  updateSwimmer: (updated: Partial<Swimmer>) => void;

  // Pools
  pools: PoolLocation[];
  addPool: (pool: Omit<PoolLocation, 'id'>) => void;
  deletePool: (id: string) => void;
  selectedPoolId: string | null;
  setSelectedPoolId: (id: string | null) => void;

  // Coaches
  coaches: Coach[];
  addCoach: (coach: Omit<Coach, 'id'>) => void;

  // Sessions & Bookings
  sessions: TrainingSession[];
  bookings: Booking[];
  addSession: (session: Omit<TrainingSession, 'id' | 'bookedStudentIds' | 'status'>) => void;
  editSession: (id: string, updated: Partial<TrainingSession>) => void;
  deleteSession: (id: string) => void;
  bookSession: (sessionId: string) => { success: boolean; message: string };
  cancelBooking: (bookingId: string) => void;
  markAttendance: (bookingId: string, status: 'attended' | 'missed', coachNotes?: string, rating?: number, distance?: number) => void;

  // Membership & Payment
  membership: UserMembership;
  plans: MembershipPlan[];
  purchaseMembership: (planId: string, paymentDetails: any) => void;

  // Bluetooth Telemetry
  bluetooth: BluetoothTelemetry;
  connectRealBluetooth: () => Promise<boolean>;
  connectSimulatedBluetooth: (type?: BluetoothTelemetry['deviceType']) => void;
  disconnectBluetooth: () => void;

  // Chat
  messages: ChatMessage[];
  sendMessage: (text: string, channel: 'community' | 'coach_direct', studentId?: string) => void;

  // Notifications
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  sendBroadcastNotification: (title: string, message: string) => void;
  requestPushPermissions: () => Promise<boolean>;

  // Navigation
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('swimflow_theme') as Theme;
    return saved || 'light';
  });

  // Language state
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('swimflow_lang') as Language;
    return saved || 'ru';
  });

  // Motto state
  const [activeMotto, setActiveMottoState] = useState<string>(() => {
    const saved = localStorage.getItem('swimflow_motto');
    return saved || 'Плыви в удовольствие';
  });

  // Active role & User state
  const [currentRole, setCurrentRoleState] = useState<UserRole>('student');
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]);

  // Active Tab navigation
  const [activeTab, setActiveTab] = useState<string>('schedule');

  // Core Data
  const [swimmer, setSwimmer] = useState<Swimmer>(() => {
    const saved = localStorage.getItem('swimflow_swimmer');
    return saved ? JSON.parse(saved) : initialSwimmer;
  });

  const [pools, setPools] = useState<PoolLocation[]>(() => {
    const saved = localStorage.getItem('swimflow_pools');
    return saved ? JSON.parse(saved) : initialPoolLocations;
  });
  const [selectedPoolId, setSelectedPoolId] = useState<string | null>(null);

  const [coaches, setCoaches] = useState<Coach[]>(() => {
    const saved = localStorage.getItem('swimflow_coaches');
    return saved ? JSON.parse(saved) : initialCoaches;
  });

  const [sessions, setSessions] = useState<TrainingSession[]>(() => {
    const saved = localStorage.getItem('swimflow_sessions');
    return saved ? JSON.parse(saved) : initialSessions;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('swimflow_bookings');
    return saved ? JSON.parse(saved) : initialBookings;
  });

  const [membership, setMembership] = useState<UserMembership>(() => {
    const saved = localStorage.getItem('swimflow_membership');
    return saved ? JSON.parse(saved) : initialUserMembership;
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('swimflow_chat');
    return saved ? JSON.parse(saved) : initialChatMessages;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('swimflow_notifs');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  // Bluetooth state
  const [bluetooth, setBluetooth] = useState<BluetoothTelemetry>(bluetoothService.getTelemetry());

  // Subscribe to Bluetooth telemetry
  useEffect(() => {
    const unsubscribe = bluetoothService.subscribe((data) => {
      setBluetooth(data);
    });
    return unsubscribe;
  }, []);

  // Theme synchronization to HTML element
  useEffect(() => {
    localStorage.setItem('swimflow_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('swimflow_lang', lang);
  };

  const setActiveMotto = (motto: string) => {
    setActiveMottoState(motto);
    localStorage.setItem('swimflow_motto', motto);
  };

  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    const foundUser = initialUsers.find((u) => u.role === role) || initialUsers[0];
    setCurrentUser(foundUser);
  };

  // Persist handlers
  useEffect(() => {
    localStorage.setItem('swimflow_swimmer', JSON.stringify(swimmer));
  }, [swimmer]);

  useEffect(() => {
    localStorage.setItem('swimflow_pools', JSON.stringify(pools));
  }, [pools]);

  useEffect(() => {
    localStorage.setItem('swimflow_coaches', JSON.stringify(coaches));
  }, [coaches]);

  useEffect(() => {
    localStorage.setItem('swimflow_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('swimflow_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('swimflow_membership', JSON.stringify(membership));
  }, [membership]);

  useEffect(() => {
    localStorage.setItem('swimflow_chat', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('swimflow_notifs', JSON.stringify(notifications));
  }, [notifications]);

  // Actions
  const updateSwimmer = (updated: Partial<Swimmer>) => {
    setSwimmer((prev) => ({ ...prev, ...updated }));
  };

  const addPool = (poolData: Omit<PoolLocation, 'id'>) => {
    const newPool: PoolLocation = {
      ...poolData,
      id: `pool-${Date.now()}`,
    };
    setPools((prev) => [newPool, ...prev]);
  };

  const deletePool = (id: string) => {
    setPools((prev) => prev.filter((p) => p.id !== id));
  };

  const addCoach = (coachData: Omit<Coach, 'id'>) => {
    const newCoach: Coach = {
      ...coachData,
      id: `coach-${Date.now()}`,
    };
    setCoaches((prev) => [...prev, newCoach]);
  };

  const addSession = (sessionData: Omit<TrainingSession, 'id' | 'bookedStudentIds' | 'status'>) => {
    const newSession: TrainingSession = {
      ...sessionData,
      id: `sess-${Date.now()}`,
      bookedStudentIds: [],
      status: 'scheduled',
    };
    setSessions((prev) => [newSession, ...prev]);
  };

  const editSession = (id: string, updated: Partial<TrainingSession>) => {
    setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, ...updated } : s)));
  };

  const deleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setBookings((prev) => prev.filter((b) => b.sessionId !== id));
  };

  const bookSession = (sessionId: string): { success: boolean; message: string } => {
    const sess = sessions.find((s) => s.id === sessionId);
    if (!sess) return { success: false, message: 'Сессия не найдена' };

    // Check membership
    if (membership.remainingSessions <= 0 && membership.totalSessions > 0) {
      return {
        success: false,
        message: 'У вас закончились занятия по абонементу! Пожалуйста, продлите абонемент.',
      };
    }

    if (sess.bookedStudentIds.includes(swimmer.id)) {
      return { success: false, message: 'Вы уже записаны на эту тренировку!' };
    }

    if (sess.bookedStudentIds.length >= sess.maxParticipants) {
      return { success: false, message: 'В этой группе не осталось свободных мест.' };
    }

    // Add student to session
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId ? { ...s, bookedStudentIds: [...s.bookedStudentIds, swimmer.id] } : s
      )
    );

    const newBooking: Booking = {
      id: `bkg-${Date.now()}`,
      sessionId,
      studentId: swimmer.id,
      bookingDate: new Date().toISOString(),
      status: 'confirmed',
    };
    setBookings((prev) => [newBooking, ...prev]);

    // Decrement session from membership if not unlimited
    if (membership.totalSessions > 0) {
      setMembership((prev) => ({
        ...prev,
        remainingSessions: Math.max(0, prev.remainingSessions - 1),
      }));
    }

    // Add in-app confirmation notification
    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title: 'Успешная запись на тренировку!',
      message: `${sess.title} (${sess.date} в ${sess.startTime}). Оставшиеся занятия: ${membership.remainingSessions - 1}`,
      type: 'schedule',
      timestamp: new Date().toISOString(),
      read: false,
      actionUrl: 'schedule',
    };
    setNotifications((prev) => [notif, ...prev]);

    return { success: true, message: 'Вы успешно записались на тренировку!' };
  };

  const cancelBooking = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    setBookings((prev) => prev.filter((b) => b.id !== bookingId));

    // Remove from session
    setSessions((prev) =>
      prev.map((s) =>
        s.id === booking.sessionId
          ? { ...s, bookedStudentIds: s.bookedStudentIds.filter((sid) => sid !== booking.studentId) }
          : s
      )
    );

    // Refund membership session
    if (membership.totalSessions > 0) {
      setMembership((prev) => ({
        ...prev,
        remainingSessions: prev.remainingSessions + 1,
      }));
    }
  };

  const markAttendance = (
    bookingId: string,
    status: 'attended' | 'missed',
    coachNotes?: string,
    rating = 5,
    distance = 1500
  ) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status,
              coachNotes: coachNotes || b.coachNotes,
              drillScores: {
                techniqueRating: rating,
                distanceCovered: distance,
                effortScore: 9,
              },
            }
          : b
      )
    );

    if (status === 'attended') {
      setSwimmer((prev) => ({
        ...prev,
        completedWorkouts: prev.completedWorkouts + 1,
        totalDistanceMeters: prev.totalDistanceMeters + distance,
      }));
    }
  };

  const purchaseMembership = (planId: string) => {
    const plan = membershipPlans.find((p) => p.id === planId) || membershipPlans[1];
    const today = new Date();
    const expiry = new Date();
    expiry.setDate(today.getDate() + plan.validDays);

    const newMembership: UserMembership = {
      id: `mem-${Date.now()}`,
      studentId: swimmer.id,
      planId: plan.id,
      planTitle: plan.title,
      totalSessions: plan.sessionsCount,
      remainingSessions: plan.sessionsCount === 0 ? 999 : plan.sessionsCount,
      startDate: today.toISOString().split('T')[0],
      endDate: expiry.toISOString().split('T')[0],
      status: 'active',
      pricePaid: plan.price,
      autoRenew: true,
    };

    setMembership(newMembership);

    const notif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title: 'Абонемент успешно оплачен и активирован!',
      message: `Тариф «${plan.title}» активен до ${expiry.toLocaleDateString()}. Желаем лёгкой воды и высоких результатов!`,
      type: 'achievement',
      timestamp: new Date().toISOString(),
      read: false,
      actionUrl: 'cabinet',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const connectRealBluetooth = async () => {
    return await bluetoothService.connectRealBluetooth();
  };

  const connectSimulatedBluetooth = (type?: BluetoothTelemetry['deviceType']) => {
    bluetoothService.connectSimulatedDevice(type || 'garmin');
  };

  const disconnectBluetooth = () => {
    bluetoothService.disconnect();
  };

  const sendMessage = (text: string, channel: 'community' | 'coach_direct', studentId?: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentRole === 'coach' ? `${currentUser.name} (Тренер)` : currentUser.name,
      senderRole: currentRole,
      avatarUrl: currentUser.avatarUrl,
      channel,
      studentId: channel === 'coach_direct' ? (studentId || swimmer.id) : undefined,
      text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const sendBroadcastNotification = (title: string, message: string) => {
    const notif: AppNotification = {
      id: `broadcast-${Date.now()}`,
      userId: 'all',
      title: `[Объявление школы] ${title}`,
      message,
      type: 'system',
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [notif, ...prev]);

    // Native browser notification if granted
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body: message });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const requestPushPermissions = async (): Promise<boolean> => {
    if ('Notification' in window) {
      const res = await Notification.requestPermission();
      return res === 'granted';
    }
    return false;
  };

  const currentTranslations = translations[language] || translations.ru;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        setCurrentRole,
        language,
        setLanguage,
        theme,
        toggleTheme,
        t: currentTranslations,
        activeMotto,
        setActiveMotto,
        swimmer,
        updateSwimmer,
        pools,
        addPool,
        deletePool,
        selectedPoolId,
        setSelectedPoolId,
        coaches,
        addCoach,
        sessions,
        bookings,
        addSession,
        editSession,
        deleteSession,
        bookSession,
        cancelBooking,
        markAttendance,
        membership,
        plans: membershipPlans,
        purchaseMembership,
        bluetooth,
        connectRealBluetooth,
        connectSimulatedBluetooth,
        disconnectBluetooth,
        messages,
        sendMessage,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        sendBroadcastNotification,
        requestPushPermissions,
        activeTab,
        setActiveTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
