import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  CreditCard,
  Home,
  Menu,
  MessageSquare,
  MoreVertical,
  RefreshCw,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/fallbackPatients';
import type { NavTab } from '../types/patient';
import { TechCareBrandMark } from './MedicalIcons';
import { PatientAvatar } from './PatientAvatar';

interface TopNavBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onRefreshPatients: () => void;
  isRefreshing: boolean;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string; icon: typeof Home }> = [
  { id: 'Overview', label: 'Overview', icon: Home },
  { id: 'Patients', label: 'Patients', icon: Users },
  { id: 'Schedule', label: 'Schedule', icon: Calendar },
  { id: 'Message', label: 'Message', icon: MessageSquare },
  { id: 'Transactions', label: 'Transactions', icon: CreditCard },
];

export function TopNavBar({
  activeTab,
  onSelectTab,
  onRefreshPatients,
  isRefreshing,
}: TopNavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="relative z-30">
      <div className="bg-white rounded-full px-4 sm:px-7 py-2.5 border border-[#EDEDED] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onSelectTab('Patients')}
          className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01F0D0] rounded-lg cursor-pointer"
          aria-label="Tech.Care Home"
        >
          <TechCareBrandMark className="h-9 sm:h-10 w-auto" />
        </button>

        {/* Desktop Navigation Tabs */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1.5 xl:gap-3"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635] ${
                  isActive
                    ? 'bg-[#01F0D0] text-[#072635] font-bold'
                    : 'text-[#072635] font-bold hover:bg-[#F6F7F8]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right User Profile & Controls */}
        <div className="flex items-center gap-3 shrink-0" ref={menuRef}>
          <div className="hidden sm:flex items-center gap-3 pr-3 border-r border-[#EDEDED]">
            <PatientAvatar
              src={DOCTOR_PROFILE.avatar}
              name={DOCTOR_PROFILE.name}
              sizeClass="w-10 h-10"
            />
            <div className="leading-tight text-left">
              <p className="text-sm font-bold text-[#072635] whitespace-nowrap">
                {DOCTOR_PROFILE.name}
              </p>
              <p className="text-xs text-[#707070] whitespace-nowrap">
                {DOCTOR_PROFILE.role}
              </p>
            </div>
          </div>

          <div className="relative flex items-center gap-1">
            <button
              type="button"
              onClick={() => setProfileMenuOpen((prev) => !prev)}
              aria-label="Clinician settings and sync options"
              aria-expanded={profileMenuOpen}
              className="p-2 rounded-full text-[#072635] hover:bg-[#F6F7F8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635]"
            >
              <Settings className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setProfileMenuOpen((prev) => !prev)}
              aria-label="Open profile menu"
              aria-expanded={profileMenuOpen}
              className="hidden sm:inline-flex p-2 rounded-full text-[#072635] hover:bg-[#F6F7F8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635]"
            >
              <MoreVertical className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            {/* Mobile nav toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-full text-[#072635] hover:bg-[#F6F7F8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            {profileMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-12 w-60 bg-white rounded-2xl border border-[#E3E4E6] py-2 z-40 shadow-sm"
              >
                <div className="px-4 py-2 border-b border-[#EDEDED] sm:hidden">
                  <p className="text-sm font-bold text-[#072635]">{DOCTOR_PROFILE.name}</p>
                  <p className="text-xs text-[#707070]">{DOCTOR_PROFILE.role}</p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onRefreshPatients();
                    setProfileMenuOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-[#072635] hover:bg-[#F6F7F8] flex items-center gap-2.5 cursor-pointer"
                >
                  <RefreshCw
                    className={`w-4 h-4 text-[#707070] ${isRefreshing ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Sync Patient Records</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectTab('Overview');
                    setProfileMenuOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-[#072635] hover:bg-[#F6F7F8] flex items-center gap-2.5 cursor-pointer"
                >
                  <Home className="w-4 h-4 text-[#707070]" aria-hidden="true" />
                  <span>Clinic Overview</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectTab('Schedule');
                    setProfileMenuOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-[#072635] hover:bg-[#F6F7F8] flex items-center gap-2.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#707070]" aria-hidden="true" />
                  <span>Today&apos;s Appointments</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden mt-2 bg-white rounded-2xl border border-[#EDEDED] p-3 flex flex-wrap gap-2"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelectTab(id);
                  setMobileMenuOpen(false);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#01F0D0] text-[#072635]'
                    : 'bg-[#F6F7F8] text-[#072635] hover:bg-[#D8FCF7]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
