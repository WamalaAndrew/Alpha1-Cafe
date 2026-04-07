import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendEmailVerification, sendPasswordResetEmail, onAuthStateChanged } from 'firebase/auth';
import { auth, db } from './firebase';
import { setDoc, doc, onSnapshot, collection, query, where, getDoc } from 'firebase/firestore';

export { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendEmailVerification, sendPasswordResetEmail, onAuthStateChanged, auth, db, setDoc, doc, getDoc, onSnapshot, collection, query, where };
