import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // ← ДОБАВИТЬ

import { routes } from './app.routes';
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_ipo21kL0HGBky76AgGIhhNhNn894vOg",
  authDomain: "angular-firebase-app-76190.firebaseapp.com",
  projectId: "angular-firebase-app-76190",
  storageBucket: "angular-firebase-app-76190.firebasestorage.app",
  messagingSenderId: "742559240980",
  appId: "1:742559240980:web:43fad2fa19ac27cf79a801"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient() // ← ВОТ ЭТО нужно, чтобы работали API-запросы
  ]
};
