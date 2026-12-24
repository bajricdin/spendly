export const Colors = {
  light: {
    text: '#22302A',
    muted: '#5E6B63',
    background: '#F7F5EF',
    card: '#FFFFFF',
    border: '#E3DFD4',
    primary: '#2F6B4F',
    onPrimary: '#FFFFFF',
    income: '#2F6B4F',
    expense: '#B4463C',
    danger: '#B4463C',
  },
  dark: {
    text: '#ECEFEA',
    muted: '#9CA89F',
    background: '#141A17',
    card: '#1E2622',
    border: '#2C3631',
    primary: '#7BC49A',
    onPrimary: '#141A17',
    income: '#7BC49A',
    expense: '#E58A7F',
    danger: '#F08A80',
  },
} as const;

export type Theme = (typeof Colors)['light'];

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const FontSize = { small: 13, body: 16, title: 20, hero: 28 } as const;
export const Radius = { sm: 8, md: 12, pill: 999 } as const;
