// src/config/firebaseTest.js
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { app } from "./firebaseConfig";

const db = getFirestore(app);

export async function testFirebaseConnection() {
  try {
    const querySnapshot = await getDocs(collection(db, "universities")); // your collection name
    querySnapshot.forEach((doc) => {
      console.log(`${doc.id} =>`, doc.data());
    });
  } catch (error) {
    console.error("Error testing Firebase connection:", error);
  }
}
