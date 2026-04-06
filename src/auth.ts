import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from './firebase';
import { setDoc, doc, onSnapshot, collection, query, where } from 'firebase/firestore';

export { signInWithEmailAndPassword, createUserWithEmailAndPassword, auth, db, setDoc, doc, onSnapshot, collection, query, where };
