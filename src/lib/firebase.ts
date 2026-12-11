import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyB_lwBDLLdGySjcjzxV11BNou3m5uuv1X0',
  authDomain: 'iwamad-chat-f1ef7.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-f1ef7-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-f1ef7',
  storageBucket: 'iwamad-chat-f1ef7.firebasestorage.app',
  messagingSenderId: '500100863067',
  appId: '1:500100863067:web:ef6c93db70beecaa255b7e',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });