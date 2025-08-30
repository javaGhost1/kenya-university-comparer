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
import { useNavigation } from "@react-navigation/native";
// import Header from "../../components/Header"
import { Ionicons, Feather, FontAwesome } from "@expo/vector-icons";
import { doc, getDoc, collection, getDocs} from "firebase/firestore";
import { db } from "../../src/config/firebaseConfig";

type Program = {
  id: string;
  name: string;
  campus?: string;
  duration?: string;
  requirements?: string | any;
  tuition?: string;
};

type School = {
  id: string;
  name: string;
  description?: string;
  programs: Program[];
};

export default function UniversityDetail() {
  const { id } = useLocalSearchParams();
  const [university, setUniversity] = useState<any>(null);
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const navigation = useNavigation();
  const renderRequirements = (requirements: any): string => {
    if (typeof requirements === 'string') {
      return requirements;
    } else if (typeof requirements === 'object' && requirements !== null) {
      return Object.entries(requirements)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
    }
    return "No requirements specified";
  };

  const fetchData = async () => {
    try {
      setLoading(true);

      const uniRef = doc(db, "universities", id as string);
      const uniSnap = await getDoc(uniRef);

      if (uniSnap.exists()) {
        setUniversity({ id: uniSnap.id, ...uniSnap.data() });
      }

      const schoolsRef = collection(db, "universities", id as string, "courses");
      const schoolsSnap = await getDocs(schoolsRef);

      const schoolsList: School[] = [];

      for (const schoolDoc of schoolsSnap.docs) {
        const schoolData = schoolDoc.data();

        let programs: Program[] = [];
        Object.entries(schoolData).forEach(([programName, details]: [string, any], index) => {
          if (typeof details === "object" && details !== null) {
            const hasProgramFields = details.campus || details.duration || details.requirements || details.tuition;
            
            if (hasProgramFields) {
              programs.push({
                id: `${schoolDoc.id}-program-${index}`,
                name: programName,
                campus: details.campus || "",
                duration: details.duration || "",
                requirements: details.requirements || "",
                tuition: details["tuition per semester"] || details.tuition || "",
              });
            }
          }
        });

        schoolsList.push({
          id: schoolDoc.id,
          name: schoolDoc.id,
          description: schoolData.description || "",
          programs,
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
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FontAwesome key={i} name="star" size={16} color="#FFD700" />);
      } else {
        stars.push(<FontAwesome key={i} name="star-o" size={16} color="#FFD700" />);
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
        <ActivityIndicator size="large" color="#1e40af" />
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
       <View style={styles.header}>
              <View style={styles.headerTop}>
                        <TouchableOpacity 
      style={styles.headerIcons} 
      onPress={() => navigation.goBack()}
    >
      <Ionicons name="school" size={24} color="white" />
      <Text style={styles.headerLogoText}>EduKenya</Text>
    </TouchableOpacity>
                        <Feather name="bell" size={24} color="white" />
                      </View>
             
             
       </View>
      {/* Header with University Image - Reference style from image */}
      <View style={styles.headerContainer}>
        <Image 
          source={{ uri: university.image || 'https://via.placeholder.com/300x150/1e40af/ffffff?text=University+Logo' }} 
          style={styles.universityLogo} 
        />
        
        <View style={styles.headerContent}>
          <Text style={styles.universityName}>{university.name}</Text>
          
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={16} color="#666" />
            <Text style={styles.locationText}>{university.location || "Nakuru"}</Text>
          </View>
          
          <View style={styles.ratingContainer}>
            {renderStars(parseFloat(university.rating) || 4.5)}
            <Text style={styles.ratingText}>{university.rating || "4.5"}</Text>
          </View>
        </View>
      </View>

      {/* Overview section - Reference style from image */}
      <View style={styles.overviewSection}>
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.overviewText}>
          {university.bio || "Explore various graduate programs at " + university.name}
        </Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleWebsite}>
          <Ionicons name="globe-outline" size={22} color="#1e40af" />
          <Text style={styles.actionText}>{university.website.replace(/^https?:\/\//, '')}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleEmail}>
          <Ionicons name="mail-outline" size={22} color="#1e40af" />
          <Text style={styles.actionText}>Email</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={handleMap}>
          <Ionicons name="map-outline" size={22} color="#1e40af" />
          <Text style={styles.actionText}>Map</Text>
        </TouchableOpacity>
        
       
      </View>

      {/* Apply Button */}
      <TouchableOpacity 
      style={styles.applyButton}
      onPress={() => {
        if (university.website) {
          Linking.openURL(university.website).catch(err =>
            console.error("Failed to open URL:", err)
          );
        }
      }}
      >
        <Text style={styles.applyButtonText}>Apply Now</Text>
      </TouchableOpacity>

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
          <Text style={styles.contentTitle}>About {university.name}</Text>
          <Text style={styles.description}>
            {university.bio || `${university.name} is a prestigious institution offering a wide range of undergraduate and graduate programs. The university is committed to academic excellence and student success.`}
          </Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{schools.reduce((total, school) => total + school.programs.length, 0)}</Text>
              <Text style={styles.statLabel}>Programs</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{university?.population || "N/A"}+</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{schools.length}</Text>
              <Text style={styles.statLabel}>Faculty</Text>
            </View>
          </View>
        </View>
      )}

      {activeTab === "programs" && (
        <View style={styles.tabContent}>
          <Text style={styles.contentTitle}>Schools & Programs</Text>
          
          {schools.length > 0 ? (
            schools.map((school) => (
              <View key={school.id} style={styles.schoolItem}>
                <TouchableOpacity 
                  style={styles.schoolHeader}
                  onPress={() => toggleItem(`school-${school.id}`)}
                >
                  <View style={styles.schoolIcon}>
                    <Ionicons name="business" size={20} color="#1e40af" />
                  </View>
                  <Text style={styles.schoolName}>{school.name}</Text>
                  <Ionicons 
                    name={expandedItems[`school-${school.id}`] ? "chevron-up" : "chevron-down"} 
                    size={20} 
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
                              <Ionicons name="book" size={16} color="#1e40af" />
                            </View>
                            <Text style={styles.programName}>{program.name}</Text>
                            <Ionicons 
                              name={expandedItems[`program-${program.id}`] ? "chevron-up" : "chevron-down"} 
                              size={16} 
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
                                  <Text style={styles.detailValue}>
                                    {renderRequirements(program.requirements)}
                                  </Text>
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
              <Text style={styles.emptyStateText}>No schools found</Text>
            </View>
          )}
        </View>
      )}

      {activeTab === "admissions" && (
        <View style={styles.tabContent}>
          <Text style={styles.contentTitle}>Admission Information</Text>
          
          <View style={styles.admissionItem}>
            <View style={styles.admissionIcon}>
              <Ionicons name="document-text" size={20} color="#1e40af" />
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
              <Ionicons name="calendar" size={20} color="#1e40af" />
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
              <Ionicons name="cash" size={20} color="#1e40af" />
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
    header: {
    backgroundColor: "#1E3A8A",
    paddingTop: 35,
    padding: 20,
    // borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    // marginBottom: 20,
  },
  headerIcons: { flexDirection: "row", alignItems: "center" },
  headerLogoText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
  },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "white" },
  subTitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginVertical: 10,
    lineHeight: 20,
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
    backgroundColor: "#1e40af",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  headerContainer: {
    width: "100%",
    backgroundColor: "white",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  universityLogo: {
    width: "100%",   // fills the width of the screen/container
    height: 200,
    borderRadius: 10,
    // marginBottom: 16,
    // resizeMode: "contain", // makes sure it doesn’t stretch weirdly
  },

  headerContent: {
    // alignItems: "center",
    width: "100%",
    // backgroundColor: "#1E3A8A",
    padding: 24,

  },
  universityName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black",
    marginBottom: 8,
    // textAlign: "center",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
   
  },
  locationText: {
    fontSize: 14,
    color: "black",
    marginLeft: 4,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    fontSize: 16,
    color: "#64748b",
    marginLeft: 6,
  },
  overviewSection: {
    backgroundColor: "white",
    padding: 20,
    // marginTop: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 12,
  },
  overviewText: {
    fontSize: 16,
    color: "#64748b",
    lineHeight: 24,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  actionButton: {
    alignItems: "center",
  },
  actionText: {
    marginTop: 6,
    fontSize: 12,
    color: "#1e40af",
    fontWeight: "500",
  },
  applyButton: {
    backgroundColor: "#1e40af",
    padding: 16,
    margin: 16,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  applyButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  tab: {
    flex: 1,
    padding: 16,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#1e40af",
  },
  tabText: {
    fontSize: 16,
    color: "#64748b",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#1e40af",
    fontWeight: "600",
  },
  tabContent: {
    backgroundColor: "white",
    padding: 20,
    marginBottom: 1,
  },
  contentTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#64748b",
    lineHeight: 24,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e40af",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "#64748b",
  },
  schoolItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    marginBottom: 12,
  },
  schoolHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  schoolIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e0e7ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  schoolName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },
  programsContainer: {
    padding: 12,
    paddingTop: 0,
    backgroundColor: "#f8fafc",
    borderRadius: 8,
  },
  programItem: {
    marginBottom: 12,
    backgroundColor: "white",
    borderRadius: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  programHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  programIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e0e7ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  programName: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#1e293b",
  },
  programDetails: {
    padding: 12,
    paddingTop: 0,
    backgroundColor: "#f8fafc",
  },
  detailItem: {
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 20,
  },
  noProgramsText: {
    textAlign: "center",
    color: "#64748b",
    fontStyle: "italic",
    padding: 16,
  },
  emptyState: {
    alignItems: "center",
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: "#64748b",
    marginTop: 12,
  },
  admissionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  admissionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e7ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  admissionDetails: {
    flex: 1,
  },
  admissionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: 8,
  },
  admissionText: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 20,
  },
});