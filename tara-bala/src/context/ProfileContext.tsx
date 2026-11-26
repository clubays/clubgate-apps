import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { VISHAKHA_INDEX } from '../data/nakshatras';
import { UserProfile } from '../types/astrology';

const STORAGE_KEY = 'tara_bala_user_profile_v1';

export const DEFAULT_USER_PROFILE: UserProfile = {
  birthNakshatraIndex: VISHAKHA_INDEX,
  birthLocation: 'কলকাতা, পশ্চিমবঙ্গ, ভারত',
  timezone: 'Asia/Kolkata',
  language: 'bn',
  ayanamsa: 'lahiri',
  notifications: {
    enabled: false,
    onNakshatraChange: true,
    onTaraChange: true,
    dailyMorningSummary: true,
    upcomingTransitionAlert: true,
    leadMinutesBeforeTransition: 30,
  },
};

function loadInitialProfile(): UserProfile {
  if (typeof window === 'undefined') return DEFAULT_USER_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_PROFILE;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      ...DEFAULT_USER_PROFILE,
      ...parsed,
      notifications: {
        ...DEFAULT_USER_PROFILE.notifications,
        ...(parsed.notifications ?? {}),
      },
    };
  } catch {
    return DEFAULT_USER_PROFILE;
  }
}

interface ProfileContextValue {
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  resetProfile: () => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(loadInitialProfile);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = profile.language;
    }
  }, [profile]);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({
      ...prev,
      ...patch,
      notifications: patch.notifications
        ? { ...prev.notifications, ...patch.notifications }
        : prev.notifications,
    }));
  }, []);

  const resetProfile = useCallback(() => {
    setProfile(DEFAULT_USER_PROFILE);
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, updateProfile, resetProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export function useProfileContext(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfileContext must be used inside ProfileProvider');
  }
  return ctx;
}
