// app/university/[id].tsx
import { useEffect, useState } from "react";
import { useLocalSearchParams, router } from "expo-router";
import { 
  ScrollView, 
  Text, 
  Image, 
  View, 
  ActivityIndicator, 
  StyleSheet, 
  TouchableOpacity,
  Linking,
  RefreshControl
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome, Feather } from "@expo/vector-icons";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../../src/config/firebaseConfig";

export default function UniversityDetail() {
  const { id } = useLocalSearchParams();
  const [university, setUniversity] = useState<any>(null);
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const fetchData = async () => {
    try {
      // 1️⃣ Fetch the university document
      const uniRef = doc(db, "universities", id as string);
      const uniSnap = await getDoc(uniRef);

      if (uniSnap.exists()) {
        setUniversity({ id: uniSnap.id, ...uniSnap.data() });
      }

      // 2️⃣ Fetch its subcollection
      const schoolsRef = collection(db, "universities", id as string, "graduate schools in Kabarak University");
      const schoolsSnap = await getDocs(schoolsRef);

      const list: any[] = [];
      schoolsSnap.forEach((d) => list.push({ id: d.id, ...d.data() }));
      setSchools(list);
    } catch (err) {
      console.error("Error fetching university:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleCall = () => {
    Linking.openURL(`tel:+254712345678`);
  };

  const handleWebsite = () => {
    Linking.openURL(`https://${university.website || "example.com"}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:info@${university.website || "example.com"}`);
  };

  const handleMap = () => {
    const address = encodeURIComponent(`${university.name}, ${university.location}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${address}`);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Ionicons key={i} name="star" size={18} color="#FFD700" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<Ionicons key={i} name="star-half" size={18} color="#FFD700" />);
      } else {
        stars.push(<Ionicons key={i} name="star-outline" size={18} color="#FFD700" />);
      }
    }
    
    return stars;
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading university details...</Text>
      </View>
    );
  }

  if (!university) {
    return (
      <View style={styles.center}>
        <Ionicons name="school" size={64} color="#ccc" />
        <Text style={styles.errorText}>University not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header with University Image */}
      <View style={styles.header}>
        {university.logo ? (
          <Image source={{ uri: university.logo }} style={styles.logo} />
        ) : (
          <View style={styles.logoPlaceholder}>
            <Ionicons name="school" size={40} color="#666" />
          </View>
        )}
        
        <View style={styles.headerContent}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{university.name}</Text>
            {university.isVerified === "true" && (
              <MaterialIcons name="verified" size={24} color="#28a745" style={styles.verifiedIcon} />
            )}
          </View>
          
          <View style={styles.metaRow}>
            <Ionicons name="location" size={16} color="#666" />
            <Text style={styles.location}>{university.location}</Text>
          </View>
          
          <View style={styles.ratingRow}>
            {renderStars(parseFloat(university.rating) || 0)}
            <Text style={styles.ratingText}>
              {university.rating} • {university.reviews || "No"} reviews
            </Text>
          </View>
          
          <Text style={styles.type}>
            {university.isPublic === "true" ? "Public University" : "Private University"}
          </Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
          <Ionicons name="call" size={22} color="#2563eb" />
          <Text style={styles.actionText}>Call</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleWebsite}>
          <Ionicons name="globe" size={22} color="#2563eb" />
          <Text style={styles.actionText}>Website</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleEmail}>
          <Ionicons name="mail" size={22} color="#2563eb" />
          <Text style={styles.actionText}>Email</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleMap}>
          <Ionicons name="map" size={22} color="#2563eb" />
          <Text style={styles.actionText}>Map</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "overview" && styles.activeTab]}
          onPress={() => setActiveTab("overview")}
        >
          <Text style={[styles.tabText, activeTab === "overview" && styles.activeTabText]}>
            Overview
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === "programs" && styles.activeTab]}
          onPress={() => setActiveTab("programs")}
        >
          <Text style={[styles.tabText, activeTab === "programs" && styles.activeTabText]}>
            Programs
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === "admissions" && styles.activeTab]}
          onPress={() => setActiveTab("admissions")}
        >
          <Text style={[styles.tabText, activeTab === "admissions" && styles.activeTabText]}>
            Admissions
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>About {university.name}</Text>
          <Text style={styles.description}>
            {university.bio || "No description provided for this university."}
          </Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>11,000+</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>1500+</Text>
              <Text style={styles.statLabel}>Postgraduates</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2002</Text>
              <Text style={styles.statLabel}>Established</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Graduation Rate</Text>
            </View>
          </View>
        </View>
      )}

      {activeTab === "programs" && (
        <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>Graduate Schools & Programs</Text>
          
          {schools.length > 0 ? (
            schools.map((school) => (
              <TouchableOpacity key={school.id} style={styles.schoolItem}>
                <View style={styles.schoolIcon}>
                  <Ionicons name="library" size={24} color="#2563eb" />
                </View>
                <View style={styles.schoolInfo}>
                  <Text style={styles.schoolName}>{school.id}</Text>
                  <Text style={styles.schoolDescription} numberOfLines={2}>
                    {school.description || "Explore various graduate programs"}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#666" />
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="school" size={48} color="#ccc" />
              <Text style={styles.emptyStateText}>No graduate schools found</Text>
            </View>
          )}
        </View>
      )}

      {activeTab === "admissions" && (
        <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>Admission Information</Text>
          
          <View style={styles.admissionItem}>
            <View style={styles.admissionIcon}>
              <Ionicons name="document-text" size={24} color="#2563eb" />
            </View>
            <View style={styles.admissionDetails}>
              <Text style={styles.admissionTitle}>Application Requirements</Text>
              <Text style={styles.admissionText}>
                Bachelor's degree with a minimum of Second Class Honors Upper Division
              </Text>
            </View>
          </View>
          
          <View style={styles.admissionItem}>
            <View style={styles.admissionIcon}>
              <Ionicons name="calendar" size={24} color="#2563eb" />
            </View>
            <View style={styles.admissionDetails}>
              <Text style={styles.admissionTitle}>Application Deadline</Text>
              <Text style={styles.admissionText}>
                September 30th for January intake
              </Text>
            </View>
          </View>
          
          <View style={styles.admissionItem}>
            <View style={styles.admissionIcon}>
              <Ionicons name="cash" size={24} color="#2563eb" />
            </View>
            <View style={styles.admissionDetails}>
              <Text style={styles.admissionTitle}>Application Fee</Text>
              <Text style={styles.admissionText}>
                KSh 2,000 for Kenyan applicants
              </Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.applyButton}>
            <Text style={styles.applyButtonText}>Apply Now</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Compare Button */}
      <TouchableOpacity style={styles.compareButton}>
        <Ionicons name="swap-horizontal" size={20} color="white" />
        <Text style={styles.compareButtonText}>Compare University</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
  },
  errorText: {
    fontSize: 18,
    color: "#666",
    marginTop: 12,
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    padding: 20,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#f1f3f5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  headerContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginRight: 6,
  },
  verifiedIcon: {
    marginLeft: 4,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  location: {
    fontSize: 16,
    color: "#666",
    marginLeft: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  ratingText: {
    fontSize: 16,
    color: "#666",
    marginLeft: 8,
  },
  type: {
    fontSize: 16,
    color: "#666",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  actionButton: {
    alignItems: "center",
  },
  actionText: {
    marginTop: 6,
    fontSize: 12,
    color: "#2563eb",
    fontWeight: "500",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  tab: {
    flex: 1,
    padding: 16,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#2563eb",
  },
  tabText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#2563eb",
    fontWeight: "600",
  },
  tabContent: {
    padding: 20,
    backgroundColor: "white",
    marginTop: 8,
    marginBottom: 20,
    borderRadius: 12,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#1a1a1a",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statItem: {
    width: "48%",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  schoolItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  schoolIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e6f2ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  schoolInfo: {
    flex: 1,
  },
  schoolName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
    color: "#1a1a1a",
  },
  schoolDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  emptyState: {
    alignItems: "center",
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: "#666",
    marginTop: 12,
  },
  admissionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  admissionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e6f2ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  admissionDetails: {
    flex: 1,
  },
  admissionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
    color: "#1a1a1a",
  },
  admissionText: {
    fontSize: 16,
    color: "#555",
    lineHeight: 22,
  },
  applyButton: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  applyButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  compareButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563eb",
    padding: 16,
    margin: 16,
    borderRadius: 8,
  },
  compareButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});