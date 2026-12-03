import { Colors } from '@/theme';

export type CategoryId = 'sports' | 'music' | 'food' | 'art';

export interface CategoryItem {
  id: CategoryId;
  label: string;
  color: string;
  iconName: 'basketball' | 'musical-notes' | 'restaurant' | 'color-palette';
}

export interface OrganizerReview {
  id: string;
  reviewerName: string;
  reviewerAvatar: string;
  date: string;
  rating: number;
  comment: string;
}

export interface Organizer {
  id: string;
  name: string;
  role: string;
  avatar: string;
  following: number;
  followers: number;
  about: string;
  reviews: OrganizerReview[];
}

export interface EventItem {
  id: string;
  title: string;
  shortTitle: string;
  category: CategoryId;
  dateLabel: string;
  fullDate: string;
  timeRange: string;
  badgeDay: string;
  badgeMonth: string;
  venue: string;
  location: string;
  city: string;
  price: number;
  goingCount: number;
  attendeeAvatars: string[];
  image: string;
  organizerId: string;
  description: string;
  isUpcoming?: boolean;
  isNearby?: boolean;
  isPast?: boolean;
  timeBucket: 'Today' | 'Tomorrow' | 'This week';
  mapCoords: { xPercent: number; yPercent: number };
}

export interface NotificationItem {
  id: string;
  actorName: string;
  actorAvatar: string;
  actionText: string;
  targetText?: string;
  timeAgo: string;
  type: 'invite' | 'follow' | 'like' | 'join';
  status?: 'pending' | 'accepted' | 'rejected';
  eventId?: string;
}

export interface FriendItem {
  id: string;
  name: string;
  followersLabel: string;
  avatar: string;
  selectedByDefault?: boolean;
}

export interface InterestTag {
  id: string;
  label: string;
  color: string;
}

export const AVATARS = {
  ashfak: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  david: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  woman1: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  man1: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
  man2: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
  woman2: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  man3: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
  woman3: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
  man4: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
  man5: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
};

export const CATEGORIES: CategoryItem[] = [
  { id: 'sports', label: 'Sports', color: Colors.coral, iconName: 'basketball' },
  { id: 'music', label: 'Music', color: Colors.orange, iconName: 'musical-notes' },
  { id: 'food', label: 'Food', color: Colors.green, iconName: 'restaurant' },
  { id: 'art', label: 'Art', color: Colors.skyBlue, iconName: 'color-palette' },
];

export const ORGANIZERS: Record<string, Organizer> = {
  'org-ashfak': {
    id: 'org-ashfak',
    name: 'Ashfak Sayem',
    role: 'Organizer',
    avatar: AVATARS.ashfak,
    following: 350,
    followers: 346,
    about:
      'Passionate live music curator and community event producer hosting unforgettable concerts, cultural festivals, and creative gatherings across London and New York.',
    reviews: [
      {
        id: 'rev-1',
        reviewerName: 'Rocks Velkeinjen',
        reviewerAvatar: AVATARS.man2,
        date: '10 Feb',
        rating: 4,
        comment:
          'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you and enjoy smooth entry.',
      },
      {
        id: 'rev-2',
        reviewerName: 'Angelina Zolly',
        reviewerAvatar: AVATARS.woman1,
        date: '08 Feb',
        rating: 5,
        comment:
          'Amazing sound quality, well-organized seating, and super friendly volunteers throughout the entire concert evening.',
      },
      {
        id: 'rev-3',
        reviewerName: 'Cristofer Nolan',
        reviewerAvatar: AVATARS.man3,
        date: '02 Feb',
        rating: 4,
        comment:
          'Great atmosphere and seamless digital ticket check-in. Looking forward to the next international music festival!',
      },
    ],
  },
  'org-david': {
    id: 'org-david',
    name: 'David Silbia',
    role: 'Organizer',
    avatar: AVATARS.david,
    following: 350,
    followers: 346,
    about:
      'Enjoy your favorite dishes and lovely moments with your friends and family. Hosting vibrant jazz nights, art exhibitions, and leadership summits across California and London.',
    reviews: [
      {
        id: 'rev-4',
        reviewerName: 'Rocks Velkeinjen',
        reviewerAvatar: AVATARS.man2,
        date: '10 Feb',
        rating: 4,
        comment:
          'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
      },
      {
        id: 'rev-5',
        reviewerName: 'Roman Kutepov',
        reviewerAvatar: AVATARS.woman2,
        date: '05 Feb',
        rating: 5,
        comment:
          'Every event organized by David has thoughtful lighting, great acoustics, and curated local food trucks.',
      },
      {
        id: 'rev-6',
        reviewerName: 'Alex Lee',
        reviewerAvatar: AVATARS.man1,
        date: '29 Jan',
        rating: 4,
        comment:
          'Smooth check-in and wonderful crowd energy. Highly recommend following for upcoming weekend shows.',
      },
    ],
  },
};

export const EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'International Band Music Concert',
    shortTitle: 'International Band Mu...',
    category: 'music',
    dateLabel: '1st May- Sat -2:00 PM',
    fullDate: '14 December, 2021',
    timeRange: 'Tuesday, 4:00PM - 9:00PM',
    badgeDay: '10',
    badgeMonth: 'JUNE',
    venue: 'Gala Convention Center',
    location: '36 Guild Street London, UK',
    city: 'London, UK',
    price: 120,
    goingCount: 20,
    attendeeAvatars: [AVATARS.woman1, AVATARS.man1, AVATARS.man2],
    image:
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-ashfak',
    description:
      'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. Live international rock and indie bands will perform across two main stages with light shows and VIP lounge access.',
    isUpcoming: true,
    isNearby: false,
    timeBucket: 'Tomorrow',
    mapCoords: { xPercent: 27, yPercent: 35 },
  },
  {
    id: 'evt-2',
    title: "Jo Malone London's Mother's Day Presents",
    shortTitle: "Jo Malone London's Mo...",
    category: 'art',
    dateLabel: 'Wed, Apr 28 • 5:30 PM',
    fullDate: '28 April, 2026',
    timeRange: 'Wednesday, 5:30PM - 8:30PM',
    badgeDay: '10',
    badgeMonth: 'JUNE',
    venue: 'Radius Gallery',
    location: 'Radius Gallery • Santa Cruz, CA',
    city: 'New York, USA',
    price: 45,
    goingCount: 20,
    attendeeAvatars: [AVATARS.woman2, AVATARS.man3, AVATARS.woman1],
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-david',
    description:
      'Celebrate spring artistry with bespoke fragrance workshops, floral arrangements, and curated gallery installations at Radius Gallery. Guests receive complimentary gift wrapping and refreshments.',
    isUpcoming: true,
    isNearby: false,
    timeBucket: 'Today',
    mapCoords: { xPercent: 74, yPercent: 44 },
  },
  {
    id: 'evt-3',
    title: 'A Virtual Evening of Smooth Jazz',
    shortTitle: 'Smooth Jazz Evening',
    category: 'music',
    dateLabel: 'Sat, May 1 • 2:00 PM',
    fullDate: '1 May, 2026',
    timeRange: 'Saturday, 2:00PM - 6:00PM',
    badgeDay: '01',
    badgeMonth: 'MAY',
    venue: 'Lot 13 Lounge',
    location: 'Lot 13 • Oakland, CA',
    city: 'New York, USA',
    price: 35,
    goingCount: 34,
    attendeeAvatars: [AVATARS.man2, AVATARS.woman3, AVATARS.man4],
    image:
      'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-david',
    description:
      'Unwind to soulful saxophone melodies, acoustic upright bass, and velvet piano sets curated by top Bay Area jazz ensembles. Available both in-person and via HD livestream.',
    isUpcoming: true,
    isNearby: true,
    timeBucket: 'Tomorrow',
    mapCoords: { xPercent: 42, yPercent: 60 },
  },
  {
    id: 'evt-4',
    title: "Women's Leadership Conference",
    shortTitle: "Women's leadership conference",
    category: 'art',
    dateLabel: '1st May- Sat -2:00 PM',
    fullDate: '24 April, 2026',
    timeRange: 'Saturday, 1:30PM - 6:00PM',
    badgeDay: '24',
    badgeMonth: 'APR',
    venue: 'Radius Gallery',
    location: 'Radius Gallery • Santa Cruz',
    city: 'New York, USA',
    price: 85,
    goingCount: 48,
    attendeeAvatars: [AVATARS.woman1, AVATARS.woman2, AVATARS.woman3],
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-david',
    description:
      'Connect with founders, designers, and creative leaders sharing actionable insights on leadership, innovation, and career growth through keynotes and interactive roundtables.',
    isUpcoming: false,
    isNearby: true,
    timeBucket: 'This week',
    mapCoords: { xPercent: 65, yPercent: 26 },
  },
  {
    id: 'evt-5',
    title: 'International Kids Safe Parents Night Out',
    shortTitle: 'International kids safe parents...',
    category: 'food',
    dateLabel: '1st May- Sat -2:00 PM',
    fullDate: '23 April, 2026',
    timeRange: 'Friday, 6:00PM - 10:00PM',
    badgeDay: '23',
    badgeMonth: 'APR',
    venue: 'Lot 13',
    location: 'Radius Gallery • Santa Cruz',
    city: 'New York, USA',
    price: 25,
    goingCount: 18,
    attendeeAvatars: [AVATARS.man1, AVATARS.woman2, AVATARS.man5],
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-ashfak',
    description:
      'A joyful community evening featuring gourmet street food, family-friendly craft zones, and acoustic music while certified supervisors host fun games for kids.',
    isUpcoming: false,
    isNearby: true,
    timeBucket: 'Today',
    mapCoords: { xPercent: 38, yPercent: 54 },
  },
  {
    id: 'evt-6',
    title: 'Collectivity Plays the Music of Jimi',
    shortTitle: 'Collectivity Plays Jimi',
    category: 'music',
    dateLabel: 'Mon, Jun 21 • 10:00 PM',
    fullDate: '21 June, 2026',
    timeRange: 'Monday, 10:00PM - 1:00AM',
    badgeDay: '21',
    badgeMonth: 'JUNE',
    venue: 'Longboard Margarita Bar',
    location: 'Longboard Margarita Bar',
    city: 'San Francisco, CA',
    price: 60,
    goingCount: 27,
    attendeeAvatars: [AVATARS.man3, AVATARS.man4, AVATARS.woman1],
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-ashfak',
    description:
      'Electric guitar tribute night celebrating classic psychedelic blues and timeless rock anthems with craft cocktails by the coast.',
    isUpcoming: true,
    isNearby: false,
    timeBucket: 'This week',
    mapCoords: { xPercent: 55, yPercent: 31 },
  },
  {
    id: 'evt-7',
    title: 'International Gala Music Festival',
    shortTitle: 'Gala Music Festival',
    category: 'music',
    dateLabel: 'Sun, Apr 25 • 10:15 AM',
    fullDate: '25 April, 2026',
    timeRange: 'Sunday, 10:15AM - 8:00PM',
    badgeDay: '25',
    badgeMonth: 'APR',
    venue: 'Gala Convention Center',
    location: '36 Guild Street London, UK',
    city: 'London, UK',
    price: 95,
    goingCount: 52,
    attendeeAvatars: [AVATARS.woman3, AVATARS.man2, AVATARS.ashfak],
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-ashfak',
    description:
      'All-day open-air and indoor gala featuring symphonic crossovers, DJ showcases, artisan food markets, and sunset performances.',
    isUpcoming: false,
    isNearby: true,
    isPast: true,
    timeBucket: 'Tomorrow',
    mapCoords: { xPercent: 22, yPercent: 48 },
  },
  {
    id: 'evt-8',
    title: 'City Marathon & Charity Run 2026',
    shortTitle: 'City Marathon 2026',
    category: 'sports',
    dateLabel: 'Sat, May 8 • 7:00 AM',
    fullDate: '8 May, 2026',
    timeRange: 'Saturday, 7:00AM - 12:00PM',
    badgeDay: '08',
    badgeMonth: 'MAY',
    venue: 'Central Park Loop',
    location: 'Central Park • New York, USA',
    city: 'New York, USA',
    price: 30,
    goingCount: 64,
    attendeeAvatars: [AVATARS.man4, AVATARS.woman1, AVATARS.man1],
    image:
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-david',
    description:
      'Join runners from across the city for a 10K and half-marathon supporting youth sports programs. Includes timing chip, finisher medal, and recovery brunch.',
    isUpcoming: true,
    isNearby: true,
    timeBucket: 'Today',
    mapCoords: { xPercent: 38, yPercent: 54 },
  },
  {
    id: 'evt-9',
    title: 'Artisan Street Food & Tasting Fair',
    shortTitle: 'Artisan Food Fair',
    category: 'food',
    dateLabel: 'Sun, May 9 • 12:00 PM',
    fullDate: '9 May, 2026',
    timeRange: 'Sunday, 12:00PM - 7:00PM',
    badgeDay: '09',
    badgeMonth: 'MAY',
    venue: 'Pier 27 Pavilion',
    location: 'Pier 27 • San Francisco, CA',
    city: 'New York, USA',
    price: 20,
    goingCount: 41,
    attendeeAvatars: [AVATARS.woman2, AVATARS.man5, AVATARS.woman3],
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-ashfak',
    description:
      'Sample signature dishes from 35+ local chefs, wood-fired bakeries, and specialty coffee roasters overlooking the waterfront.',
    isUpcoming: false,
    isNearby: false,
    isPast: true,
    timeBucket: 'This week',
    mapCoords: { xPercent: 65, yPercent: 26 },
  },
  {
    id: 'evt-10',
    title: 'Premier Sunset Tennis Open',
    shortTitle: 'Sunset Tennis Open',
    category: 'sports',
    dateLabel: 'Thu, May 13 • 4:30 PM',
    fullDate: '13 May, 2026',
    timeRange: 'Thursday, 4:30PM - 9:00PM',
    badgeDay: '13',
    badgeMonth: 'MAY',
    venue: 'Queens Court Arena',
    location: 'Queens Club • New York, USA',
    city: 'New York, USA',
    price: 75,
    goingCount: 29,
    attendeeAvatars: [AVATARS.man2, AVATARS.man3, AVATARS.woman1],
    image:
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80',
    organizerId: 'org-david',
    description:
      'Watch top seeded players compete in twilight exhibition matches with courtside refreshments and live commentary.',
    isUpcoming: false,
    isNearby: true,
    isPast: true,
    timeBucket: 'Tomorrow',
    mapCoords: { xPercent: 78, yPercent: 48 },
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    actorName: 'David Silbia',
    actorAvatar: AVATARS.woman2,
    actionText: 'Invite',
    targetText: "Jo Malone London's Mother's",
    timeAgo: 'Just now',
    type: 'invite',
    status: 'pending',
    eventId: 'evt-2',
  },
  {
    id: 'notif-2',
    actorName: 'Adnan Safi',
    actorAvatar: AVATARS.man1,
    actionText: 'Started following you',
    timeAgo: '5 min ago',
    type: 'follow',
  },
  {
    id: 'notif-3',
    actorName: 'Joan Baker',
    actorAvatar: AVATARS.man2,
    actionText: 'Invite',
    targetText: 'A virtual Evening of Smooth Jazz',
    timeAgo: '20 min ago',
    type: 'invite',
    status: 'pending',
    eventId: 'evt-3',
  },
  {
    id: 'notif-4',
    actorName: 'Ronald C. Kinch',
    actorAvatar: AVATARS.woman3,
    actionText: 'Like your events',
    timeAgo: '1 hr ago',
    type: 'like',
    eventId: 'evt-1',
  },
  {
    id: 'notif-5',
    actorName: 'Clara Tolson',
    actorAvatar: AVATARS.man5,
    actionText: 'Join your Event',
    targetText: 'Gala Music Festival',
    timeAgo: '9 hr ago',
    type: 'join',
    eventId: 'evt-7',
  },
  {
    id: 'notif-6',
    actorName: 'Jennifer Fritz',
    actorAvatar: AVATARS.man4,
    actionText: 'Invite you',
    targetText: 'International Kids Safe',
    timeAgo: 'Tue , 5:10 pm',
    type: 'invite',
    status: 'pending',
    eventId: 'evt-5',
  },
  {
    id: 'notif-7',
    actorName: 'Eric G. Prickett',
    actorAvatar: AVATARS.man3,
    actionText: 'Started following you',
    timeAgo: 'Wed, 3:30 pm',
    type: 'follow',
  },
];

export const FRIENDS: FriendItem[] = [
  { id: 'fr-1', name: 'Alex Lee', followersLabel: '2k Followers', avatar: AVATARS.man1, selectedByDefault: true },
  { id: 'fr-2', name: 'Micheal Ulasi', followersLabel: '56 Followers', avatar: AVATARS.man3, selectedByDefault: false },
  { id: 'fr-3', name: 'Cristofer', followersLabel: '300 Followers', avatar: AVATARS.man2, selectedByDefault: true },
  { id: 'fr-4', name: 'David Silbia', followersLabel: '5k Followers', avatar: AVATARS.woman3, selectedByDefault: false },
  { id: 'fr-5', name: 'Ashfak Sayem', followersLabel: '402 Followers', avatar: AVATARS.man4, selectedByDefault: true },
  { id: 'fr-6', name: 'Rocks Velkeinjen', followersLabel: '893 Followers', avatar: AVATARS.man5, selectedByDefault: false },
  { id: 'fr-7', name: 'Roman Kutepov', followersLabel: '225 Followers', avatar: AVATARS.woman2, selectedByDefault: true },
  { id: 'fr-8', name: 'Cristofer Nolan', followersLabel: '322 Followers', avatar: AVATARS.david, selectedByDefault: false },
  { id: 'fr-9', name: 'Jhon Wick', followersLabel: '1.2k Followers', avatar: AVATARS.ashfak, selectedByDefault: true },
  { id: 'fr-10', name: 'Zenifero Bolex', followersLabel: '2k Followers', avatar: AVATARS.woman1, selectedByDefault: false },
];

export const ALL_INTEREST_TAGS: InterestTag[] = [
  { id: 'games', label: 'Games Online', color: Colors.primary },
  { id: 'concert', label: 'Concert', color: Colors.coral },
  { id: 'music', label: 'Music', color: Colors.orange },
  { id: 'art', label: 'Art', color: Colors.purple },
  { id: 'movie', label: 'Movie', color: Colors.green },
  { id: 'others', label: 'Others', color: Colors.skyBlue },
  { id: 'sports', label: 'Sports', color: '#39C3F2' },
  { id: 'food', label: 'Food & Drink', color: '#4D69FA' },
];

export const LOCATIONS = ['New York, USA', 'London, UK', 'San Francisco, CA', 'Oakland, CA'];
