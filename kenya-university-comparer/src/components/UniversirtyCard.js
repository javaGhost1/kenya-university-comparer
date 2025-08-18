import React from "react";
import { StyleSheet, Text, View, Platform } from "react-native";

export default function UniversityCard({name, location, rating}){
    return(
        <View style={[styles.card, Platform.OS === "web" && styles.webShadow]}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.location}>{location}</Text>
            <Text style={styles.rating}>{rating}</Text>

        </View>
    )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginVertical: 8,
    borderRadius: 10,
    // Native shadow (iOS & Android)
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  // Web shadow
  webShadow: {
    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});