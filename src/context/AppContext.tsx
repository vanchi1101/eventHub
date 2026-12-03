import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  ALL_INTEREST_TAGS,
  AVATARS,
  CategoryId,
  EVENTS,
  EventItem,
  INITIAL_NOTIFICATIONS,
  NotificationItem,
} from '@/data/mockData';

export interface FilterState {
  categories: CategoryId[];
  timeRange: 'Today' | 'Tomorrow' | 'This week' | null;
  location: string;
  priceMin: number;
  priceMax: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  following: number;
  followers: number;
  about: string;
  interests: string[];
}

interface AppContextValue {
  isAuthenticated: boolean;
  hasSeenOnboarding: boolean;
  user: UserProfile;
  events: EventItem[];
  bookmarkedIds: string[];
  bookedEventIds: string[];
  followedOrganizerIds: string[];
  notifications: NotificationItem[];
  selectedCategory: CategoryId | null;
  searchQuery: string;
  filter: FilterState;
  drawerOpen: boolean;
  filterModalOpen: boolean;
  inviteModalOpen: boolean;
  shareModalEventId: string | null;
  unreadMessagesCount: number;

  completeOnboarding: () => void;
  signIn: (email?: string) => void;
  signUp: (name: string, email: string) => void;
  signOut: () => void;
  toggleBookmark: (eventId: string) => void;
  bookTicket: (eventId: string) => void;
  toggleFollowOrganizer: (organizerId: string) => void;
  respondNotification: (notifId: string, action: 'accepted' | 'rejected') => void;
  clearNotifications: () => void;
  restoreNotifications: () => void;
  setSelectedCategory: (cat: CategoryId | null) => void;
  setSearchQuery: (q: string) => void;
  applyFilter: (next: FilterState) => void;
  resetFilter: () => void;
  setDrawerOpen: (open: boolean) => void;
  setFilterModalOpen: (open: boolean) => void;
  setInviteModalOpen: (open: boolean) => void;
  setShareModalEventId: (eventId: string | null) => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  addQuickEvent: (title: string, category: CategoryId, location: string, price: number) => void;
}

const DEFAULT_FILTER: FilterState = {
  categories: [],
  timeRange: null,
  location: 'New York, USA',
  priceMin: 20,
  priceMax: 120,
};

const INITIAL_USER: UserProfile = {
  name: 'Ashfak Sayem',
  email: 'ashfak@eventhub.com',
  avatar: AVATARS.ashfak,
  following: 350,
  followers: 346,
  about:
    'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. Always discovering live concerts and weekend cultural festivals.',
  interests: ALL_INTEREST_TAGS.slice(0, 6).map((t) => t.id),
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [events, setEvents] = useState<EventItem[]>(EVENTS);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['evt-2', 'evt-4']);
  const [bookedEventIds, setBookedEventIds] = useState<string[]>(['evt-1']);
  const [followedOrganizerIds, setFollowedOrganizerIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [shareModalEventId, setShareModalEventId] = useState<string | null>(null);

  const value = useMemo<AppContextValue>(
    () => ({
      isAuthenticated,
      hasSeenOnboarding,
      user,
      events,
      bookmarkedIds,
      bookedEventIds,
      followedOrganizerIds,
      notifications,
      selectedCategory,
      searchQuery,
      filter,
      drawerOpen,
      filterModalOpen,
      inviteModalOpen,
      shareModalEventId,
      unreadMessagesCount: 3,

      completeOnboarding: () => setHasSeenOnboarding(true),
      signIn: (email) => {
        if (email?.trim()) {
          setUser((prev) => ({ ...prev, email: email.trim() }));
        }
        setIsAuthenticated(true);
      },
      signUp: (name, email) => {
        setUser((prev) => ({
          ...prev,
          name: name.trim() || prev.name,
          email: email.trim() || prev.email,
        }));
        setIsAuthenticated(true);
      },
      signOut: () => {
        setDrawerOpen(false);
        setIsAuthenticated(false);
      },
      toggleBookmark: (eventId) => {
        setBookmarkedIds((prev) =>
          prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
        );
      },
      bookTicket: (eventId) => {
        setBookedEventIds((prev) => (prev.includes(eventId) ? prev : [...prev, eventId]));
      },
      toggleFollowOrganizer: (organizerId) => {
        setFollowedOrganizerIds((prev) =>
          prev.includes(organizerId)
            ? prev.filter((id) => id !== organizerId)
            : [...prev, organizerId]
        );
      },
      respondNotification: (notifId, action) => {
        setNotifications((prev) =>
          prev.map((item) => (item.id === notifId ? { ...item, status: action } : item))
        );
      },
      clearNotifications: () => setNotifications([]),
      restoreNotifications: () => setNotifications(INITIAL_NOTIFICATIONS),
      setSelectedCategory,
      setSearchQuery,
      applyFilter: (next) => {
        setFilter(next);
        setFilterModalOpen(false);
      },
      resetFilter: () => {
        setFilter(DEFAULT_FILTER);
        setSelectedCategory(null);
      },
      setDrawerOpen,
      setFilterModalOpen,
      setInviteModalOpen,
      setShareModalEventId,
      updateUserProfile: (patch) => setUser((prev) => ({ ...prev, ...patch })),
      addQuickEvent: (title, category, location, price) => {
        const newEvent: EventItem = {
          id: `evt-${Date.now()}`,
          title: title.trim() || 'Community Meetup Live',
          shortTitle: title.trim() || 'Community Meetup',
          category,
          dateLabel: 'Fri, May 15 • 6:30 PM',
          fullDate: '15 May, 2026',
          timeRange: 'Friday, 6:30PM - 9:30PM',
          badgeDay: '15',
          badgeMonth: 'MAY',
          venue: location.split('•')[0]?.trim() || 'City Hall',
          location: location.trim() || 'Central Venue • New York, USA',
          city: 'New York, USA',
          price: Number.isFinite(price) ? price : 40,
          goingCount: 12,
          attendeeAvatars: [AVATARS.ashfak, AVATARS.woman1, AVATARS.man1],
          image:
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
          organizerId: 'org-ashfak',
          description:
            'Newly published community event created directly inside EventHub. Invite your friends and reserve your spot early!',
          isUpcoming: true,
          isNearby: true,
          timeBucket: 'This week',
          mapCoords: { xPercent: 52, yPercent: 46 },
        };
        setEvents((prev) => [newEvent, ...prev]);
        setBookedEventIds((prev) => [...prev, newEvent.id]);
      },
    }),
    [
      isAuthenticated,
      hasSeenOnboarding,
      user,
      events,
      bookmarkedIds,
      bookedEventIds,
      followedOrganizerIds,
      notifications,
      selectedCategory,
      searchQuery,
      filter,
      drawerOpen,
      filterModalOpen,
      inviteModalOpen,
      shareModalEventId,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
