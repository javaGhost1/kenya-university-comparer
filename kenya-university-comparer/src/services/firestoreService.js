import { db } from '../config/firebaseConfig';
import { collection, getDocs, doc, getDoc, addDoc } from 'firebase/firestore';

// Fetch all universities
export const getUniversities = async () => {
  const querySnapshot = await getDocs(collection(db, 'universities'));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Fetch single university
export const getUniversityById = async (id) => {
  const docRef = doc(db, 'universities', id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

// Add new university
export const addUniversity = async (university) => {
  return await addDoc(collection(db, 'universities'), university);
};
