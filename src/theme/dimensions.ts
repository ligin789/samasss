import { Dimensions } from 'react-native';

export const SCREEN_WIDTH = Dimensions.get('window').width;

export const dimensions = {
  screenPadding: 16,
  detailPadding: 20,
  buttonHeight: 48,
  inputHeight: 52,
  iconButton: 40,
  bottomBarHeight: 76,
  tabBarHeight: 64,
};

// Android sizes local images to their pixel dimensions unless width and height are set,
// so fills must state both explicitly (absoluteFill alone is not enough).
export const imageFill = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
} as const;
