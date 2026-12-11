// The app's theme: every colour, spacing, font size and corner radius in one place.
// Colours are named by their ROLE (what they are used for), not by how they look.

export const Colors = {
  light: {
    text: '#22302A', // dark charcoal-green
    muted: '#5E6B63', // less important text: labels, dates
    background: '#F7F5EF', // warm off-white
    card: '#FFFFFF',
    border: '#E3DFD4',
    primary: '#2F6B4F', // Spendly's main colour (forest green)
    onPrimary: '#FFFFFF', // text drawn on top of the primary colour
    income: '#2F6B4F',
    expense: '#B4463C',
    danger: '#B4463C', // error messages and borders in forms
  },
  dark: {
    text: '#ECEFEA',
    muted: '#9CA89F',
    background: '#141A17', // very dark green-grey, not pure black
    card: '#1E2622',
    border: '#2C3631',
    primary: '#7BC49A', // lighter green so it stays readable on dark
    onPrimary: '#141A17',
    income: '#7BC49A',
    expense: '#E58A7F',
    danger: '#F08A80',
  },
} as const;

// "Theme" is the type of one set of colours, e.g. Colors.light.
export type Theme = (typeof Colors)['light'];

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const FontSize = { small: 13, body: 16, title: 20, hero: 28 } as const;
export const Radius = { sm: 8, md: 12, pill: 999 } as const;
