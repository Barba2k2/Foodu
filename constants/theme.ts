import { Dimensions } from 'react-native';

const { height, width } = Dimensions.get('window');

export const COLORS = {
    // New Color Palette
    primary: '#100048',        // Dark navy blue from palette
    secondary: '#FF8001',      // Orange from palette
    tertiary: '#FFB101',       // Golden yellow from palette
    quaternary: '#FFE201',     // Bright yellow from palette
    neutral: '#F2F2F2',        // Light gray from palette
    
    // Updated colors using new palette
    success: "#0ABE75",
    black: "#100048",          // Using primary dark navy
    black2: "#1D272F",
    info: "#FF8001",           // Using secondary orange
    warning: "#FFE201",        // Using quaternary bright yellow
    error: "#F75555",
    disabled: "#F2F2F2",       // Using neutral light gray
    white: "#FFFFFF",
    secondaryWhite: "#F8F8F8",
    tertiaryWhite: "#F7F7F7",
    greeen: "#0ABE75",
    red: "#f65554",
    gray: "#9E9E9E",
    gray2: "#35383F",
    gray3: "#9E9E9E",
    dark1: "#100048",          // Using primary dark navy
    dark2: "#1F222A",
    dark3: "#35383F",
    greyscale900: "#212121",
    greyScale800: "#424242",
    grayscale700: "#616161",
    grayscale400: "#BDBDBD",
    greyscale300: "#E0E0E0",
    greyscale500: "#FAFAFA",
    greyscale600: "#757575",
    grayscale200: "#EEEEEE",
    grayscale100: "#F5F5F5",
    
    // Updated transparent colors using new palette
    transparentPrimary: "rgba(16, 0, 72, 0.08)",      // Primary dark navy
    transparentSecondary: "rgba(255, 128, 1, 0.15)",  // Secondary orange
    transparentTertiary: "rgba(255, 177, 1, 0.1)",    // Tertiary golden yellow
    transparentQuaternary: "rgba(255, 226, 1, 0.1)",  // Quaternary bright yellow
    transparentNeutral: "rgba(242, 242, 242, 0.5)",   // Neutral light gray
    transparentRed: "rgba(255,62,61, .15)",
    transparentWhite: "rgba(255,255,255, .2)",
    transparentWhite2: "rgba(255,255,255, .5)",
    blackTie: "#474747",
    grayTie: '#BCBCBC',
    blue: "#FF8001",           // Using secondary orange

     // color and background color for notifications - updated with new palette
    security: '#100048',       // Primary dark navy
    card: "#FF8001",          // Secondary orange
    payment: "#FFB101",       // Tertiary golden yellow
    update: "#FFE201",        // Quaternary bright yellow
    account: "#100048",       // Primary dark navy
    transparentSecurity: "rgba(16, 0, 72, 0.08)",
    transparentCard: "rgba(255, 128, 1, 0.08)",
    transparentPayment: "rgba(255, 177, 1, 0.08)",
    transparentUpdate: "rgba(255, 226, 1, 0.08)",
    transparentAccount: "rgba(16, 0, 72, 0.08)",
};

export const SIZES = {
    // Global SIZES
    base: 8,
    font: 14,
    radius: 30,
    padding: 8,
    padding2: 12,
    padding3: 16,

    // FONTS Sizes
    largeTitle: 50,
    h1: 36,
    h2: 22,
    h3: 16,
    h4: 14,
    body1: 30,
    body2: 20,
    body3: 16,
    body4: 14,

    // App Dimensions
    width,
    height,
};

export const FONTS = {
    largeTitle: { fontFamily: 'black', fontSize: SIZES.largeTitle, lineHeight: 55, color: "black" },
    h1: { fontFamily: 'bold', fontSize: SIZES.h1, lineHeight: 36, color: "black" },
    h2: { fontFamily: 'bold', fontSize: SIZES.h2, lineHeight: 30, color: "black" },
    h3: { fontFamily: 'bold', fontSize: SIZES.h3, lineHeight: 22, color: "black" },
    h4: { fontFamily: 'bold', fontSize: SIZES.h4, lineHeight: 20 },
    body1: { fontFamily: 'regular', fontSize: SIZES.body1, lineHeight: 36, color: "black" },
    body2: { fontFamily: 'regular', fontSize: SIZES.body2, lineHeight: 30, color: "black" },
    body3: { fontFamily: 'regular', fontSize: SIZES.body3, lineHeight: 22, color: "black" },
    body4: { fontFamily: 'regular', fontSize: SIZES.body4, lineHeight: 20, color: "black" },
};



const appTheme = { COLORS, SIZES, FONTS };

export default appTheme;