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
import Header from "../../components/Header"
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { doc, getDoc, collection, getDocs, DocumentData } from "firebase/firestore";
import { db } from "../../src/config/firebaseConfig";

interface Program {
  id: string;
  name: string;
  campus?: string;
  duration?: string;
  requirements?: string;
  tuition?: string;
}

interface School {
  id: string;
  name: string;
  programs: Program[];
  description?: string;
}

export default function UniversityDetail() {
  const { id } = useLocalSearchParams();
  const [university, setUniversity] = useState<any>(null);
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

const fetchData = async () => {
  try {
    const uniRef = doc(db, "universities", id as string);
    const uniSnap = await getDoc(uniRef);

    if (uniSnap.exists()) {
      setUniversity({ id: uniSnap.id, ...uniSnap.data() });
    }

    const schoolsRef = collection(db, "universities", id as string, "graduate schools in Kabarak University");
    const schoolsSnap = await getDocs(schoolsRef);

    const schoolsList: School[] = [];

    for (const schoolDoc of schoolsSnap.docs) {
      const schoolData = schoolDoc.data();
      let programs: any[] = [];

      // courses is a MAP field inside the school doc
      if (schoolData.courses && typeof schoolData.courses === "object") {
        const coursePrograms = Object.entries(schoolData.courses).map(
          ([courseName, details]: [string, any], index) => ({
            id: `${schoolDoc.id}-course-${index}`,
            name: courseName,
            campus: details.campus || "",
            duration: details.duration || "",
            requirements: details.requirements || "",
            tuition: details["tuition per semester"] || details.tuition || ""
          })
        );
        programs.push(...coursePrograms);
      }


      // Final school object
      schoolsList.push({
        id: schoolDoc.id,
        name: schoolDoc.id,
        description: schoolData.description || "",
        programs
      });
    }

    setSchools(schoolsList);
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

  const handleWebsite = () => {
    if (university?.website) {
      Linking.openURL(university.website.startsWith('http') ? university.website : `https://${university.website}`);
    }
  };

  const handleEmail = () => {
    if (university?.email) {
      Linking.openURL(`mailto:${university.email}`);
    } else if (university?.website) {
      Linking.openURL(`mailto:info@${university.website}`);
    }
  };

  const handleMap = () => {
    const address = encodeURIComponent(`${university?.name || ''}, ${university?.location || ''}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${address}`);
  };

  const renderStars = (rating: number) => {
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

  const toggleItem = (itemId: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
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
      {/* Header with Back Button */}
      <View style={styles.topBar}>
        
      <Header title="University Details" />

     
      </View>
      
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
            {university.isVerified && (
              <MaterialIcons name="verified" size={24} color="#28a745" style={styles.verifiedIcon} />
            )}
          </View>
          
          <View style={styles.metaRow}>
            <Ionicons name="location" size={16} color="#666" />
            <Text style={styles.location}>{university.location || "Nairobi"} • </Text>
            <Text style={styles.type}>
              {university.isPublic ? "Public" : "Private"}
            </Text>
          </View>
          
          <View style={styles.ratingRow}>
            {renderStars(parseFloat(university.rating) || 0)}
            <Text style={styles.ratingText}>
              {/* {university.rating || "5.0"} • {university.reviews || ""} */}
            </Text>
          </View>
          

        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>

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
      <TouchableOpacity style={styles.applyButton}>
            <Text style={styles.applyButtonText}>Apply Now</Text>
          </TouchableOpacity>

      {/* Tab Navigation */}
      <View style={styles.filterRow}>
        <TouchableOpacity 
          style={[styles.filterChip, activeTab === "overview" && styles.activeTab]}
          onPress={() => setActiveTab("overview")}
        >
          <Text style={[styles.chipText, activeTab === "overview" && styles.activeTabText]}>
            Overview
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterChip, activeTab === "programs" && styles.activeChip]}
          onPress={() => setActiveTab("programs")}
        >
          <Text style={[styles.chipText, activeTab === "programs" && styles.activeTabText]}>
            Programs
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterChip, activeTab === "admissions" && styles.activeChip]}
          onPress={() => setActiveTab("admissions")}
        >
          <Text style={[styles.chipText, activeTab === "admissions" && styles.activeTabText]}>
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
        </View>
      )}

      {activeTab === "programs" && (
        <View style={styles.tabContent}>
          <Text style={styles.sectionTitle}>Graduate Schools & Programs</Text>
          
          {schools.length > 0 ? (
            schools.map((school) => (
              <View key={school.id} style={styles.schoolItem}>
                <TouchableOpacity 
                  style={styles.schoolHeader}
                  onPress={() => toggleItem(`school-${school.id}`)}
                >
                  <View style={styles.schoolIcon}>
                    <Ionicons name="library" size={24} color="#2563eb" />
                  </View>
                  <View style={styles.schoolInfo}>
                    <Text style={styles.schoolName}>{school.name}</Text>
                    {school.description && (
                      <Text style={styles.schoolDescription} numberOfLines={2}>
                        {school.description}
                      </Text>
                    )}
                  </View>
                  <Ionicons 
                    name={expandedItems[`school-${school.id}`] ? "chevron-up" : "chevron-down"} 
                    size={24} 
                    color="#666" 
                  />
                </TouchableOpacity>
                
                {expandedItems[`school-${school.id}`] && (
                  <View style={styles.programsContainer}>
                    {school.programs.length > 0 ? (
                      school.programs.map((program) => (
                        <View key={program.id} style={styles.programItem}>
                          <TouchableOpacity 
                            style={styles.programHeader}
                            onPress={() => toggleItem(`program-${program.id}`)}
                          >
                            <View style={styles.programIcon}>
                              <Ionicons name="book" size={20} color="#2563eb" />
                            </View>
                            <Text style={styles.programName}>{program.name}</Text>
                            <Ionicons 
                              name={expandedItems[`program-${program.id}`] ? "chevron-up" : "chevron-down"} 
                              size={20} 
                              color="#666" 
                            />
                          </TouchableOpacity>
                          
                          {expandedItems[`program-${program.id}`] && (
                            <View style={styles.programDetails}>
                              {program.campus && (
                                <View style={styles.detailItem}>
                                  <Text style={styles.detailLabel}>Campus:</Text>
                                  <Text style={styles.detailValue}>{program.campus}</Text>
                                </View>
                              )}
                              {program.duration && (
                                <View style={styles.detailItem}>
                                  <Text style={styles.detailLabel}>Duration:</Text>
                                  <Text style={styles.detailValue}>{program.duration}</Text>
                                </View>
                              )}
                              {program.tuition && (
                                <View style={styles.detailItem}>
                                  <Text style={styles.detailLabel}>Tuition:</Text>
                                  <Text style={styles.detailValue}>KSh {program.tuition} per semester</Text>
                                </View>
                              )}
                              {program.requirements && (
                                <View style={styles.detailItem}>
                                  <Text style={styles.detailLabel}>Requirements:</Text>
                                  <Text style={styles.detailValue}>{program.requirements}</Text>
                                </View>
                              )}
                            </View>
                          )}
                        </View>
                      ))
                    ) : (
                      <Text style={styles.noProgramsText}>No programs available</Text>
                    )}
                  </View>
                )}
              </View>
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
                • Completed application form{"\n"}
                • Academic transcripts{"\n"}
                • Recommendation letters{"\n"}
                • Statement of purpose{"\n"}
                • Application fee payment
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
                September 30th for January intake{"\n"}
                March 31st for August intake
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
                KSh 2,000 for Kenyan applicants{"\n"}
                $50 for international applicants
              </Text>
            </View>
          </View>
          
          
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
    paddingHorizontal: 12,
    paddingTop: 8,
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
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    // padding: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  backBtn: {
    padding: 4,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 16,
    flex: 1,
  },
  header: {
    flexDirection: "row",
    // padding: 20,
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
    fontSize: 14,
  },
  location: {
    fontSize: 14,
    color: "#666",
    marginLeft: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  ratingText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 8,
  },
  type: {
    fontSize: 14,
    color: "#666",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 6,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  actionButton: {
    alignItems: "center",
  },
    filterRow: { flexDirection: "row", marginVertical: 16, },
  filterChip: {
    // backgroundColor: "#eee",
    paddingHorizontal: 14,
    paddingVertical: 8,
    // borderRadius: 20,
    marginRight: 8,

  },
  activeChip: {    
     borderBottomColor: "#2563eb",
    borderBottomWidth: 1,

 },
  chipText: { color: "#333", fontSize: 14 },
 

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
    backgroundColor: "white",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1a1a1a",
    padding: 20,
    paddingBottom: 0,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  schoolItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  schoolHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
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
  programsContainer: {
    padding: 16,
    paddingTop: 0,
    backgroundColor: "#f8f9fa",
  },
  programItem: {
    marginBottom: 16,
    backgroundColor: "white",
    borderRadius: 8,
    overflow: "hidden",
  },
  programHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  programIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e6f2ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  programName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
  },
  programDetails: {
    padding: 12,
    paddingTop: 0,
    backgroundColor: "#f8f9fa",
  },
  detailItem: {
    flexDirection: "row",
    marginBottom: 8,
  },
  detailLabel: {
    width: 100,
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },
  detailValue: {
    flex: 1,
    fontSize: 14,
    color: "#666",
  },
  noProgramsText: {
    textAlign: "center",
    color: "#666",
    fontStyle: "italic",
    padding: 16,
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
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
    margin: 16,
    borderRadius: 25,
    alignItems: "center",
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