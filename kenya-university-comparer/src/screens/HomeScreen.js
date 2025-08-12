// import React, { useEffect } from "react";
// import { View, Text } from "react-native";
// import { getFirestore, collection, getDocs } from "firebase/firestore";
// import { app } from "../config/firebaseConfig"; // path from screens → config

// export default function HomeScreen() {
//   useEffect(() => {
//     const testFirebase = async () => {
//       try {
//         const db = getFirestore(app);
//         const querySnapshot = await getDocs(collection(db, "testCollection"));
//         querySnapshot.forEach((doc) => {
//           console.log(`${doc.id} =>`, doc.data());
//         });
//         console.log("✅ Firebase connection successful");
//       } catch (error) {
//         console.error("❌ Firebase connection failed:", error);
//       }
//     };

//     testFirebase();
//   }, []);

//   return (
//     <View style={{ padding: 20 }}>
//       <Text>Firebase Test Running... Check Console Logs</Text>
//     </View>
//   );
// }

import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { testFirebaseConnection } from "../config/firebaseTest";

export default function HomeScreen() {
  useEffect(() => {
    testFirebaseConnection();
  }, []);

  return (
    <View>
      <Text>Testing Firebase Connection...</Text>
    </View>
  );
}
