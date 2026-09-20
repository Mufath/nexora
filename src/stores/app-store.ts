import { create } from 'zustand'

interface AppState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  currentUser: { id: string; name: string; email: string; role: string; businessId: string; businessName: string } | null;
  setCurrentUser: (user: AppState['currentUser']) => void;
  notifications: number;
  setNotifications: (count: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  currentUser: {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'owner',
    businessId: 'biz_1',
    businessName: 'Toko Jaya Abadi'
  },
  setCurrentUser: (user) => set({ currentUser: user }),
  notifications: 3,
  setNotifications: (count) => set({ notifications: count })
}));
