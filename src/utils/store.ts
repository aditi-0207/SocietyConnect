export type UserRole = 'admin' | 'resident';

export interface House {
  id: string;
  houseNumber: string;
  password?: string; // Storing plain text for demo purposes
  ownerName: string;
  registeredAt: number;
}

export interface VoteOption {
  id: string;
  label: string;
  votes: string[]; // Array of house IDs that voted for this option
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'vote' | 'announcement';
  status: 'active' | 'closed';
  options: VoteOption[];
  createdAt: number;
}

export interface Session {
  userId: string;
  role: UserRole;
  houseNumber?: string;
}

const STORAGE_KEYS = {
  HOUSES: 'housing_votes_houses',
  EVENTS: 'housing_votes_events',
  SESSION: 'housing_votes_session'
};

// Initialize default admin if not exists
const initStore = () => {
  if (!localStorage.getItem(STORAGE_KEYS.HOUSES)) {
    localStorage.setItem(STORAGE_KEYS.HOUSES, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify([]));
  }
};

initStore();

export const store = {
  // Houses
  getHouses: (): House[] =>
  JSON.parse(localStorage.getItem(STORAGE_KEYS.HOUSES) || '[]'),
  saveHouses: (houses: House[]) =>
  localStorage.setItem(STORAGE_KEYS.HOUSES, JSON.stringify(houses)),
  addHouse: (house: Omit<House, 'id' | 'registeredAt'>) => {
    const houses = store.getHouses();
    if (houses.some((h) => h.houseNumber === house.houseNumber)) {
      throw new Error('House number already registered');
    }
    const newHouse: House = {
      ...house,
      id: Math.random().toString(36).substr(2, 9),
      registeredAt: Date.now()
    };
    store.saveHouses([...houses, newHouse]);
    return newHouse;
  },

  // Events
  getEvents: (): Event[] =>
  JSON.parse(localStorage.getItem(STORAGE_KEYS.EVENTS) || '[]'),
  saveEvents: (events: Event[]) =>
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events)),
  addEvent: (event: Omit<Event, 'id' | 'createdAt'>) => {
    const events = store.getEvents();
    const newEvent: Event = {
      ...event,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    store.saveEvents([newEvent, ...events]);
    return newEvent;
  },
  updateEvent: (updatedEvent: Event) => {
    const events = store.getEvents();
    store.saveEvents(
      events.map((e) => e.id === updatedEvent.id ? updatedEvent : e)
    );
  },
  deleteEvent: (id: string) => {
    const events = store.getEvents();
    store.saveEvents(events.filter((e) => e.id !== id));
  },
  vote: (eventId: string, optionId: string, houseId: string) => {
    const events = store.getEvents();
    const eventIndex = events.findIndex((e) => e.id === eventId);
    if (eventIndex === -1) throw new Error('Event not found');

    const event = events[eventIndex];
    if (event.status !== 'active') throw new Error('Voting is closed');

    // Remove previous vote if any
    event.options.forEach((opt) => {
      opt.votes = opt.votes.filter((id) => id !== houseId);
    });

    // Add new vote
    const option = event.options.find((o) => o.id === optionId);
    if (option) {
      option.votes.push(houseId);
    }

    store.saveEvents(events);
  },

  // Session
  getSession: (): Session | null => {
    const session = localStorage.getItem(STORAGE_KEYS.SESSION);
    return session ? JSON.parse(session) : null;
  },
  setSession: (session: Session | null) => {
    if (session) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }
};