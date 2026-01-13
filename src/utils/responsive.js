import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const scale = (size) => (width / 375) * size;
export const verticalScale = (size) => (height / 812) * size;
