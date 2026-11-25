import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult
} from 'firebase/auth';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ''
};

// Check if Firebase keys are provided
export const isFirebaseConfigured = (): boolean => {
  return !!(
    firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.apiKey !== ''
  );
};

// Initialize Firebase App singleton safely
export const app = getApps().length > 0
  ? getApp()
  : initializeApp(
      isFirebaseConfigured()
        ? firebaseConfig
        : {
            apiKey: 'mock-key-for-dev',
            projectId: 'zerelia-atelier',
            authDomain: 'zerelia-atelier.firebaseapp.com',
            appId: '1:123456789:web:mock'
          }
    );

export const auth = getAuth(app);

// Helper to set up invisible Recaptcha verifier
export const setupRecaptcha = (containerId: string): RecaptchaVerifier | null => {
  if (typeof window === 'undefined') return null;

  try {
    // Clear any previous recaptcha widget if present
    if ((window as any).recaptchaVerifier) {
      try {
        (window as any).recaptchaVerifier.clear();
      } catch (e) {
        // ignore
      }
    }

    const verifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {
        // reCAPTCHA solved - will allow signInWithPhoneNumber
      },
      'expired-callback': () => {
        console.warn('[Firebase Auth] reCAPTCHA expired, please retry.');
      }
    });

    (window as any).recaptchaVerifier = verifier;
    return verifier;
  } catch (error) {
    console.error('[Firebase Auth] Recaptcha setup error:', error);
    return null;
  }
};

// Helper to send real SMS OTP to phone number
export const sendFirebasePhoneOtp = async (
  phoneNumberWithCountryCode: string,
  containerId: string = 'recaptcha-container'
): Promise<{ success: boolean; confirmationResult?: ConfirmationResult; error?: string }> => {
  try {
    const verifier = setupRecaptcha(containerId);
    if (!verifier) {
      return { success: false, error: 'Could not initialize reCAPTCHA verifier.' };
    }

    const confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumberWithCountryCode,
      verifier
    );

    return { success: true, confirmationResult };
  } catch (error: any) {
    console.error('[Firebase Auth] Send OTP error:', error);
    let errorMsg = error?.message || 'Failed to send OTP via Firebase.';
    if (error?.code === 'auth/invalid-phone-number') {
      errorMsg = 'Invalid phone number format. Please check the number.';
    } else if (error?.code === 'auth/too-many-requests') {
      errorMsg = 'Too many requests. Please wait a few moments before retrying.';
    } else if (error?.code === 'auth/quota-exceeded') {
      errorMsg = 'SMS quota temporarily exceeded.';
    }
    return { success: false, error: errorMsg };
  }
};
