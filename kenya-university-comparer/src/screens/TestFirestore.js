// src/screens/TestFirestore.js
import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { db } from "../config/firebaseConfig"; 
import { collection, getDocs } from "firebase/firestore";
import UniversityCard from "../components/UniversirtyCard";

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
        // console.log("Fetched universities:", uniList);
        setUniversities(uniList);
      } catch (error) {
        console.error("Error fetching universities:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Universities</Text>
      {universities.map((uni) => (
        <UniversityCard
         key={uni.id}
          name={uni.name}
          location={uni.location}
          rating={uni.rating}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
});