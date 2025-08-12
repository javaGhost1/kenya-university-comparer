// src/screens/TestFirestore.js
import React, { useEffect, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { db } from "../config/firebaseConfig"; 
import { collection, getDocs } from "firebase/firestore";

export default function TestFirestore() {
  const [universities, setUniversities] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "universities"));
        const uniList = [];
        querySnapshot.forEach((doc) => {
          uniList.push({ id: doc.id, ...doc.data() });
        });
        console.log("Fetched universities:", uniList);
        setUniversities(uniList);
      } catch (error) {
        console.error("Error fetching universities:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Universities</Text>
      {universities.map((uni) => (
        <View key={uni.id} style={{ marginVertical: 10 }}>
          <Text style={{ fontSize: 18 }}>{uni.name}</Text>
          <Text>{uni.location}</Text>
          <Text>Rating: {uni.rating}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
