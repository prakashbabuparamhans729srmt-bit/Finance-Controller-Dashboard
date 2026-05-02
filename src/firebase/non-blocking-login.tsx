'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

/** 
 * अनाम साइन-इन शुरू करें (Initiate anonymous sign-in) 
 * 'A to Z Esh' प्रोटोकॉल के गेस्ट मोड के लिए।
 */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** 
 * ईमेल/पासवर्ड साइन-अप शुरू करें (Initiate email/password sign-up) 
 * नए एडमिन अकाउंट के लिए।
 */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  createUserWithEmailAndPassword(authInstance, email, password);
}

/** 
 * ईमेल/पासवर्ड साइन-इन शुरू करें (Initiate email/password sign-in) 
 */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password);
}

/** 
 * साइन-आउट शुरू करें (Initiate sign-out) 
 * यह डैशबोर्ड साइडबार द्वारा उपयोग किया जाता है।
 */
export function initiateSignOut(authInstance: Auth): void {
  signOut(authInstance).catch((err) => {
    console.error("Logout error", err);
  });
}