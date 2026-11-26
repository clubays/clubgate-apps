import { useProfileContext } from '../context/ProfileContext';

export function useUserProfile() {
  return useProfileContext();
}
