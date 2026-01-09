import Constants from 'expo-constants';

export const projectConstants = Object.freeze({
    accessToken: "accessToken",
    user: "user",
})

export const apiUrl = Constants.expoConfig?.extra?.apiUrl;
export const termsUrl = Constants.expoConfig?.extra?.urlUseTerms;
export const oneSignalAppId = Constants.expoConfig?.extra?.oneSignalAppId;
export const registerUrl = Constants.expoConfig?.extra?.registerUrl;
export const subscriptionUrl = Constants.expoConfig?.extra?.subscriptionUrl;