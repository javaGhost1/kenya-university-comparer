import { View, Text, FlatList, TextInput, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { colors } from "../theme/colors";
// import Svg, { Path } from "react-native-svg";


export default function HomeScreen() {
    const universities = [
    { id: "1", name: "University of Nairobi", logo: "https://upload.wikimedia.org/wikipedia/commons/5/58/Universityofnairobi.jpg" },
    { id: "2", name: "Kenyatta University", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Kenyatta_University_Entrance.jpg" },
    { id: "3", name: "Strathmore University", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/An_aerial_view_of_Strathmore-University_Keri_campus.jpg/800px-An_aerial_view_of_Strathmore-University_Keri_campus.jpg" },
  ];

  const courses = [
    { id: "1", title: "Computer Science", image: "https://i.ytimg.com/vi/CxGSnA-RTsA/maxresdefault.jpg" },
    { id: "2", title: "Business Administration", image: "https://smesouthafrica.co.za/wp-content/uploads/2024/08/Business-administration-.jpg" },
    { id: "3", title: "Medicine", image: "https://media.istockphoto.com/id/1223737192/vector/medicine-icon-vector-illustration-medicine-vector-illustration-template-medicine-icon-design.jpg?s=612x612&w=0&k=20&c=tyZHi-ZTFsjrQO5dHdftTwRKB3guBaxAkoS-QVoS5Xk=" },
    { id: "4", title: "Law", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVGAE77vBBf5waDduDOkOP8VnqA3ElqKVKCQ&s" },
  ];
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      {/* Header */}
      
      <View style={styles.header}>
        <Text style={styles.title}>Kenya University Comparer</Text>
        <Text style={styles.subtitle}>Choose your future, powered by .ke</Text>
        <TextInput
          style={styles.search}
          placeholder="Search for a course"
          placeholderTextColor={colors.gray}
        />
      </View>

      {/* Curved Bottom */}



      {/* Verified Universities */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Verified University Profiles</Text>
        <View style={styles.cardRow}>
          <View style={styles.card}>
            <Image
              source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/58/Universityofnairobi.jpg" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>University of Nairobi</Text>
            <Text style={styles.cardSubtitle}>uoa.ac.ke</Text>
          </View>

          <View style={styles.card}>
            <Image
              source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Kenyatta_University_Entrance.jpg" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Kenyatta University</Text>
            <Text style={styles.cardSubtitle}>ku.ac.ke</Text>
          </View>
        </View>
      </View>

      {/* Comparison Tool Preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Side-by-Side Comparison Tool</Text>
        <View style={styles.cardRow}>
          <View style={styles.compareCard}>
            <Text style={styles.cardTitle}>University of Nairobi</Text>
            <Text style={styles.metric}>Ksh 26,000–28,500 per year</Text>
            <Text style={styles.cardSubtitle}>Graduation Rate</Text>
          </View>

          <Text style={styles.vs}>VS</Text>

          <View style={styles.compareCard}>
            <Text style={styles.cardTitle}>Kenyatta University</Text>
            <Text style={styles.metric}>Ksh 16,000–25,000 per year</Text>
            <Text style={styles.cardSubtitle}>Accreditation 60%</Text>
          </View>
        </View>
      </View>

      {/* Course Finder */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Finder</Text>
        <TextInput
          style={styles.search}
          placeholder="BSc Computer Science"
          placeholderTextColor={colors.gray}
        />
      </View>

      {/* Featured universities */}
        <View style={styles.section}>
                <Text style={styles.sectionTitle}>Featured Universities</Text>
                <FlatList
                data={universities}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.uniCard}>
                    <Image source={{ uri: item.logo }} style={styles.uniLogo} />
                    <Text style={styles.uniName}>{item.name}</Text>
                    </TouchableOpacity>
                )}
                />
            </View>

      {/* Popular Courses */}
        <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Courses</Text>
        <View style={styles.courseGrid}>
          {courses.map((course) => (
            <TouchableOpacity key={course.id} style={styles.courseCard}>
              <Image source={{ uri: course.image }} style={styles.courseImage} />
              <Text style={styles.courseTitle}>{course.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingBottom: 40, // space for the curve
  },
  title: { fontSize: 22, fontWeight: "bold", color: "white", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "white", marginBottom: 16 },
  search: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  section: { marginTop: 20, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: colors.text, marginBottom: 12 },
  cardRow: { flexDirection: "row", justifyContent: "space-between" },
  card: {
    flex: 1,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    padding: 10,
    marginRight: 10,
  },
  compareCard: {
    flex: 1,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    padding: 14,
    marginRight: 10,
    alignItems: "center",
  },
  cardImage: { width: "100%", height: 100, borderRadius: 8, marginBottom: 8 },
  cardTitle: { fontSize: 14, fontWeight: "600", color: colors.text },
  cardSubtitle: { fontSize: 12, color: colors.gray },
  metric: { fontSize: 18, fontWeight: "bold", marginVertical: 6, color: colors.primary },
  vs: { alignSelf: "center", fontWeight: "bold", fontSize: 16, marginHorizontal: 8 },
 
//  universities
  uniCard: {
    marginRight: 16,
    alignItems: "center",
  },
  uniLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 6,
    backgroundColor: "#eee",
  },
  uniName: {
    fontSize: 14,
    textAlign: "center",
    maxWidth: 100,
  },
  // Courses
  courseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  courseCard: {
    width: "48%",
    marginBottom: 16,
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
  },
  courseImage: {
    width: "100%",
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: "500",
  },

}); 