import { FONTS } from '@/constants/fonts';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { LogBox } from 'react-native';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

//Ignore all log notifications
LogBox.ignoreAllLogs();

export default function RootLayout() {
  const [loaded] = useFonts(FONTS);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="addnewaddress" />
        <Stack.Screen name="addnewcard" />
        <Stack.Screen name="addpromo" />
        <Stack.Screen name="address" />
        <Stack.Screen name="call" />
        <Stack.Screen name="facerecognitionwalkthrough" />
        <Stack.Screen name="facerecognitionscan" />
        <Stack.Screen name="cancelorder" />
        <Stack.Screen name="cancelorderpaymentmethods" />
        <Stack.Screen name="categories" />
        <Stack.Screen name="changeemail" />
        <Stack.Screen name="changepassword" />
        <Stack.Screen name="changepin" />
        <Stack.Screen name="chat" />
        <Stack.Screen name="checkoutorders" />
        <Stack.Screen name="checkoutordersaddress" />
        <Stack.Screen name="checkoutorderscompleted" />
        <Stack.Screen name="createnewpassword" />
        <Stack.Screen name="createnewpin" />
        <Stack.Screen name="customerservice" />
        <Stack.Screen name="discountfoods" />
        <Stack.Screen name="driverdetails" />
        <Stack.Screen name="editprofile" />
        <Stack.Screen name="ereceipt" />
        <Stack.Screen name="favourite" />
        <Stack.Screen name="fillyourprofile" />
        <Stack.Screen name="fingerprint" />
        <Stack.Screen name="fooddetails" />
        <Stack.Screen name="fooddetailsabout" />
        <Stack.Screen name="fooddetailsadditem" />
        <Stack.Screen name="fooddetailsoffers" />
        <Stack.Screen name="foodreviews" />
        <Stack.Screen name="forgotpasswordemail" />
        <Stack.Screen name="forgotpasswordmethods" />
        <Stack.Screen name="forgotpasswordphonenumber" />
        <Stack.Screen name="givetipfordriver" />
        <Stack.Screen name="login" />
        <Stack.Screen name="mycart" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="otpverification" />
        <Stack.Screen name="paymentmethods" />
        <Stack.Screen name="ratethedriver" />
        <Stack.Screen name="ratetherestaurant" />
        <Stack.Screen name="recommendedfoods" />
        <Stack.Screen name="search" />
        <Stack.Screen name="searchingdriver" />
        <Stack.Screen name="settingshelpcenter" />
        <Stack.Screen name="settingsinvitefriends" />
        <Stack.Screen name="settingslanguage" />
        <Stack.Screen name="settingsnotifications" />
        <Stack.Screen name="settingspayment" />
        <Stack.Screen name="settingsprivacypolicy" />
        <Stack.Screen name="settingssecurity" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="topupconfirmpin" />
        <Stack.Screen name="topupewalletamount" />
        <Stack.Screen name="topupmethods" />
        <Stack.Screen name="trackdriver" />
        <Stack.Screen name="transactionhistory" />
        <Stack.Screen name="videocall" />
        <Stack.Screen name="voicecall" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="whatsyourmood" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
}