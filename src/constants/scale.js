import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const SCALE =
  width >= 1024 ? 2.2 :
    width >= 600 ? 1.45 :
      1.0;

export function scale(value) {
  return Math.round(value * SCALE);
}

export const IS_KIOSK = width >= 1024;
export const IS_TABLET = width >= 600;