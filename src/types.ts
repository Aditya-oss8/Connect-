export type TabType = 'dashboard' | 'devices' | 'services' | 'settings';

export interface AlertItem {
  id: string;
  sender: string;
  message: string;
  time: string;
  icon: string;
  type: 'mail' | 'traffic' | 'system' | 'call';
  unread: boolean;
}

export interface DeviceItem {
  id: string;
  name: string;
  category: 'phone' | 'watch' | 'obd' | 'audio' | 'sensors';
  connected: boolean;
  battery: number;
  signal: number; // 0-100%
  lastSync: string;
  macAddress: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  active: boolean;
  statusText: string;
  icon: string;
  category: 'Core' | 'Media' | 'Safety' | 'Analytics';
  latencyMs?: number;
}

export interface MediaTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationSec: number;
  coverUrl: string;
  genre: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  relation: string;
  avatarUrl?: string;
  recentType?: 'incoming' | 'outgoing' | 'missed';
  recentTime?: string;
}

export interface RouteInfo {
  destination: string;
  etaMinutes: number;
  distanceKm: number;
  trafficDelayMinutes: number;
  routeSteps: string[];
}

export interface ActiveCallState {
  contactName: string;
  phoneNumber: string;
  durationSeconds: number;
  isMuted: boolean;
  isSpeaker: boolean;
  status: 'dialing' | 'connected' | 'ended';
}
