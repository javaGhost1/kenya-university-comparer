import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type University = {
  id: string;
  name: string;
  image?: string;
  domain?: string;
  isVerified?: boolean;
};

type Props = {
  uni: University;
  onPress: () => void;
};

export default function UniversityCard({ uni, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: uni.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{uni.name}</Text>
        

          {uni.isVerified && (
            <MaterialIcons name="verified" size={16} color="#1A3D2D" />
          )}
        </View>
        <Text style={styles.subtitle}>{uni.domain}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    borderRadius: 12,
    backgroundColor: "#fff",
    // overflow: "hidden",
    elevation: 3, // shadow for Android
    marginBottom: 8,
  },
  image: {
    width: "100%",
    height: 120,
  },
  content: {
    padding: 8,
    width: 140,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  subtitle: {
    color: "#555",
    fontSize: 14,
  },
});
