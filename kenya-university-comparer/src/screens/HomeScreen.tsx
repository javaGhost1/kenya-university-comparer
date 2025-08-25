import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
// import { colors } from "../theme/colors";
import { MaterialIcons, Ionicons, Feather } from "@expo/vector-icons";
import { useEffect, useState } from "react";

import { useRouter } from "expo-router";
import { db } from "../config/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import UniversityCard from "../components/UniversityCard"
// function UniversityCard({uni, onPress}){
//   return (
//     <TouchableOpacity style={styles.card} onPress={onPress}>
//       <Image source={{ uri: uni.logo }} style={styles.cardImage} />
//       <View style={styles.cardContent}>
//         <View style={styles.universityTitle}>
//           <Text style={styles.cardTitle}>{uni.name}</Text>
//           {uni.isVerified && (
//             <MaterialIcons name="verified" size={16} color="#1A3D2D" />
//           )}
//         </View>
//         <Text style={styles.cardSubtitle}>{uni.website || "No website"}</Text>
//       </View>
//     </TouchableOpacity>
//   );
// }
export default function HomeScreen() {
  // Define text colors for university names
  const textColors = ['#1a237e', '#01579b', '#004d40', '#311b92', '#006064', '#33691e'];

// type Course = {
//   id: string;
//   diploma: string;
//   higher_diploma: string;
//   tuition_per_semester: {
//     semester_fees: {
//       semester_1: number;
//       semester_2: number;
//       semester_3: number;
//       semester_4: number;
//       semester_5: number;
//       semester_6: number;
//       semester_7: number;
//       semester_8: number;
//     };
//     total: number;
//   };
// };
type Course = {
  id: string;
  title: string;
  university: string;
};
  type University = {
    id: string;
    name: string;
    location: string;
    image?: string;
    isVerified: boolean;
  }
  const router = useRouter();
  const [universities, setUniversities] = useState<University[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from firestore
  useEffect(() => {
    const fetchData = async () => {
      try {
        // fetch universities
        const uniSnap = await getDocs(collection(db, "universities"));
        const uniList: University[] = uniSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as University[];

        setUniversities(uniList);

          // 2. fetch nested courses
        const coursesRef = collection(db, "courses");
        const courseCategoriesSnap = await getDocs(coursesRef);

        let allCourses: Course[] = [];

        for (const categoryDoc of courseCategoriesSnap.docs) {
          const categoryRef = collection(db, "courses", categoryDoc.id);
          const subCourseSnap = await getDocs(categoryRef);

          subCourseSnap.forEach((courseDoc) => {
            const data = courseDoc.data();
            console.log("Fetched course:", courseDoc.id, data); //debug
            allCourses.push({
              id: courseDoc.id,
              title: data.title || courseDoc.id.replace(/_/g, " "),
              university: data.university || categoryDoc.id.replace(/_/g, " "),
            });
          });
        }
        setCourses(allCourses);

        // setCourses(courseSnap.docs.map(doc => ({id: doc.id, ...doc.data()})));
      } catch (error){
        console.error("Error fetching data:", error);
      } finally{
        setLoading(false)
      }
    };
    fetchData();
  }, [])
  if (loading){
    return(
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#1E3A8A"/>
      </View>
    );
  }
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      {/* Enhanced Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerIcons}>
            <Ionicons name="school" size={24} color="white" />
            <Text style={styles.headerLogoText}>EduKenya</Text>
          </View>
          <Feather name="bell" size={24} color="white" />
        </View>
        
        <View style={styles.headerContent}>
          <Text style={styles.title}>Find Your Perfect</Text>
          <Text style={styles.title}>University Match</Text>
          <Text style={styles.subtitle}>Compare programs, costs, and outcomes across Kenyan universities</Text>
        </View>
        
        <View style={styles.headerStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>50+</Text>
            <Text style={styles.statLabel}>Universities</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>200+</Text>
            <Text style={styles.statLabel}>Programs</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>Compare</Text>
            <Text style={styles.statLabel}>Tool</Text>
          </View>
        </View>
        
        <View style={styles.headerGraphics}>
          <View style={styles.graphicCircle}></View>
          <View style={styles.graphicSquare}></View>
          <View style={styles.graphicTriangle}></View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => router.push("/explore")}>
          <Ionicons name="search" size={15} color="#1A3D2D" />
          <Text style={styles.actionText}>Find University</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={()=> router.push("/compare")}>
          <Ionicons name="library" size={15} color="#1A3D2D" />
          <Text style={styles.actionText}>Compare</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="book" size={15} color="#1A3D2D" />
          <Text style={styles.actionText}>Programs</Text>
        </TouchableOpacity>
      </View>

      {/* Verified Universities */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Verified University Profiles</Text>
          <View style={styles.verifiedBadge}>
            <MaterialIcons name="verified" size={16} color="#1A3D2D" />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        </View>
        <View style={styles.cardRow}>
        
              {universities.filter((u) => u.isVerified).slice(0,2).map((uni)=>(
              <UniversityCard 
                key={uni.id} 
                uni={uni} 
                onPress={() => router.push(`/university/${uni.id}`)} 
                />
              ))}
            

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

      {/* Course Finder - Simplified */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Find Your Course</Text>
        <View style={styles.courseFinder}>
          <Text style={styles.courseFinderText}>Explore hundreds of courses across Kenyan universities</Text>
          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreButtonText}>Explore Courses</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured universities */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Universities</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={universities}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity style={styles.uniCard}>
              <View style={styles.uniLogoContainer}>
                <Image source={{ uri: item.image }} style={styles.uniLogo} />
                {item.isVerified && (
                  <View style={styles.verifiedIcon}>
                    <MaterialIcons name="verified" size={12} color="white" />
                  </View>
                )}
              </View>
              <Text style={[styles.uniName, { color: textColors[index % textColors.length] }]}>
                {item.name} {item.isVerified && <MaterialIcons name="verified" size={14} color="#1A3D2D" style={styles.inlineIcon} />}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Popular Courses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Courses</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.courseGrid}>
          {courses.map((course) => (
            <TouchableOpacity key={course.id} style={styles.courseCard}>
              {/* <Image source={{ uri: course.image }} style={styles.courseImage} /> */}
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={{ fontSize: 12, color: "#666" }}>{course.university}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f5f5f5" 
  },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    backgroundColor: "#1E3A8A",
    minHeight: 240,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogoText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  headerContent: {
    marginBottom: 20,
  },
  title: { 
    fontSize: 24, 
    fontWeight: '700', 
    color: "white", 
    marginBottom: 4 
  },
  subtitle: { 
    fontSize: 14, 
    color: "rgba(255, 255, 255, 0.8)", 
    marginTop: 8,
    lineHeight: 20,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  headerGraphics: {
    position: 'absolute',
    right: 20,
    bottom: 20,
  },
  graphicCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  graphicSquare: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    position: 'absolute',
    right: 45,
    bottom: 30,
    transform: [{ rotate: '15deg' }],
  },
  graphicTriangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 20,
    borderRightWidth: 20,
    borderBottomWidth: 35,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    position: 'absolute',
    right: 20,
    bottom: 50,
    transform: [{ rotate: '20deg' }],
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
    zIndex: 10,
  },
  actionButton: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginHorizontal: 1,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  actionText: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '600',
    color: '#1A3D2D',
  },
  section: { 
    // marginTop: 24, 
    paddingHorizontal: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: "700", 
    color: "#333" ,
    paddingVertical: 10,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    fontSize: 12,
    color: "#1A3D2D",
    fontWeight: '600',
    marginLeft: 4,
  },
  seeAllText: {
    color: "#1A3D2D",
    fontWeight: '600',
  },
  cardRow: { 
    flexDirection: "row", 
    justifyContent: "space-between" 
  },
  card: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 12,
    maxWidth: 160,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardContent: {
    // padding: 12,
  },
  universityTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardImage: { 
    width: "100%", 
    height: 120, 
    marginBottom: 8 
  },
  cardTitle: { 
    fontSize: 14, 
    fontWeight: "600", 
    color: "#333",
    marginRight: 4,
  },
  cardSubtitle: { 
    fontSize: 12, 
    color: "#666",
    marginTop: 4,
  },
  compareCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    marginRight: 10,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  metric: { 
    fontSize: 16, 
    fontWeight: "500", 
    marginVertical: 10, 
    color: "#1A3D2D" 
  },
  vs: { 
    alignSelf: "center", 
    fontWeight: "bold", 
    fontSize: 16, 
    marginHorizontal: 8,
    color: "#1A3D2D" 
  },
  courseFinder: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  courseFinderText: {
    fontSize: 16,
    color: "#333",
    textAlign: 'center',
    marginBottom: 16,
  },
  exploreButton: {
    backgroundColor: "#1A3D2D",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  exploreButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  // Universities
  uniCard: {
    marginRight: 16,
    alignItems: "center",
  },
  uniLogoContainer: {
    position: 'relative',
  },
  uniLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
    backgroundColor: "#eee",
  },
  verifiedIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: "#1A3D2D",
    borderRadius: 10,
    padding: 4,
  },
  uniName: {
    fontSize: 14,
    textAlign: "center",
    maxWidth: 100,
    fontWeight: '500',
  },
  inlineIcon: {
    marginLeft: 4,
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
    backgroundColor: "white",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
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
    color: "#333",
  },
});