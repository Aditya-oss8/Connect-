/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  TabType,
  AlertItem,
  DeviceItem,
  ServiceItem,
  MediaTrack,
  RouteInfo,
} from './types';
import {
  INITIAL_ALERTS,
  INITIAL_DEVICES,
  INITIAL_SERVICES,
  PLAYLIST,
  CONTACTS,
  DEFAULT_ROUTE,
} from './data/mockData';

import { Header } from './components/Header';
import { BottomNavBar } from './components/BottomNavBar';
import { DashboardView } from './components/DashboardView';
import { DevicesView } from './components/DevicesView';
import { ServicesView } from './components/ServicesView';
import { SettingsView } from './components/SettingsView';

import { NavigationModal } from './components/modals/NavigationModal';
import { MediaModal } from './components/modals/MediaModal';
import { PhoneModal } from './components/modals/PhoneModal';
import { AlertsModal } from './components/modals/AlertsModal';
import { ProfileModal } from './components/modals/ProfileModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('dashboard');

  // Core Application Data State
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [devices, setDevices] = useState<DeviceItem[]>(INITIAL_DEVICES);
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [route, setRoute] = useState<RouteInfo>(DEFAULT_ROUTE);

  // Media State
  const [currentTrack, setCurrentTrack] = useState<MediaTrack>(PLAYLIST[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Modals state
  const [navModalOpen, setNavModalOpen] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const [alertsModalOpen, setAlertsModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  // Handlers for devices
  const handleToggleConnect = (id: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, connected: !d.connected } : d))
    );
  };

  const handleAddDevice = (newDevice: DeviceItem) => {
    setDevices((prev) => [newDevice, ...prev]);
  };

  // Handlers for services
  const handleToggleService = (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  // Handlers for alerts
  const handleDismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleClearAllAlerts = () => {
    setAlerts([]);
  };

  // Handler for route updating
  const handleUpdateRoute = (destination: string, eta: number, km: number) => {
    setRoute((prev) => ({
      ...prev,
      destination,
      etaMinutes: eta,
      distanceKm: km,
    }));
  };

  const connectedPhone = devices.find((d) => d.category === 'phone') || devices[0];
  const bgServiceActive = services.find((s) => s.id === 's1')?.active ?? true;

  return (
    <div className="bg-[#101415] text-[#e0e3e5] min-h-screen flex flex-col font-sans selection:bg-[#3d90ff] selection:text-[#002957]">
      {/* Top Header Bar */}
      <Header
        connectedDevice={connectedPhone}
        serviceActive={bgServiceActive}
        onOpenProfile={() => setProfileModalOpen(true)}
        onSelectDevicesTab={() => setCurrentTab('devices')}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full px-5 md:px-10 py-6 overflow-y-auto pb-32 md:pb-28">
        {currentTab === 'dashboard' && (
          <DashboardView
            connectedDevice={connectedPhone}
            serviceActive={bgServiceActive}
            alerts={alerts}
            route={route}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onTogglePlay={(e) => {
              e.stopPropagation();
              setIsPlaying(!isPlaying);
            }}
            onOpenNavigation={() => setNavModalOpen(true)}
            onOpenMedia={() => setMediaModalOpen(true)}
            onOpenPhone={() => setPhoneModalOpen(true)}
            onOpenAlerts={() => setAlertsModalOpen(true)}
          />
        )}

        {currentTab === 'devices' && (
          <DevicesView
            devices={devices}
            onToggleConnect={handleToggleConnect}
            onAddDevice={handleAddDevice}
          />
        )}

        {currentTab === 'services' && (
          <ServicesView
            services={services}
            onToggleService={handleToggleService}
          />
        )}

        {currentTab === 'settings' && <SettingsView />}
      </main>

      {/* Bottom Nav Bar (Mobile & Floating Desktop) */}
      <BottomNavBar
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab)}
      />

      {/* Interactive Modals */}
      {navModalOpen && (
        <NavigationModal
          route={route}
          onClose={() => setNavModalOpen(false)}
          onUpdateRoute={handleUpdateRoute}
        />
      )}

      {mediaModalOpen && (
        <MediaModal
          currentTrack={currentTrack}
          playlist={PLAYLIST}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          onSelectTrack={(track) => {
            setCurrentTrack(track);
            setIsPlaying(true);
          }}
          onClose={() => setMediaModalOpen(false)}
        />
      )}

      {phoneModalOpen && (
        <PhoneModal
          contacts={CONTACTS}
          onClose={() => setPhoneModalOpen(false)}
        />
      )}

      {alertsModalOpen && (
        <AlertsModal
          alerts={alerts}
          onDismissAlert={handleDismissAlert}
          onClearAll={handleClearAllAlerts}
          onClose={() => setAlertsModalOpen(false)}
        />
      )}

      {profileModalOpen && (
        <ProfileModal onClose={() => setProfileModalOpen(false)} />
      )}
    </div>
  );
}
