// Simple responsive hook for Expo projects
import { useWindowDimensions } from 'react-native';

export function useResponsive() {
  const { width, height } = useWindowDimensions();
  return { width, height };
}


// Simple shadow helper used by some screens – returns a static style object
export function createShadow(config?: any) {
  return {
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  };
}



