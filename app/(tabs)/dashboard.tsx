import React, { useEffect, useState, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
  StyleSheet,
  RefreshControl,
  Dimensions,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fetchGovernmentSchemes, GovernmentScheme } from '../../services/schemeService';

const { width } = Dimensions.get('window');

/* ---------- sample data (adapted) ---------- */
const farmerData = {
  name: 'Ravi Kumar',
  location: 'Punjab, India',
  season: 'Rabi Season 2024',
  farmSize: '5.2 acres',
};

const cropsData = [
  {
    id: 'crop-1',
    name: 'Wheat',
    variety: 'HD-2967',
    area: '2.5 acres',
    image: 'https://images.unsplash.com/photo-1689111515057-a26ed5f3a6c5?auto=format&fit=crop&w=800&q=60',
    daysToHarvest: 75,
    taskCompletion: 85,
    healthStatus: 'excellent',
  },
  {
    id: 'crop-2',
    name: 'Rice',
    variety: 'Basmati 370',
    area: '1.8 acres',
    image: 'https://images.unsplash.com/photo-1655903724829-37b3cd3d4ab9?auto=format&fit=crop&w=800&q=60',
    daysToHarvest: 95,
    taskCompletion: 72,
    healthStatus: 'good',
  },
  {
    id: 'crop-3',
    name: 'Corn',
    variety: 'Sweet Corn',
    area: '0.9 acres',
    image: 'https://images.unsplash.com/photo-1600367051858-9cc795d50a52?auto=format&fit=crop&w=800&q=60',
    daysToHarvest: 85,
    taskCompletion: 90,
    healthStatus: 'excellent',
  },
];

const upcomingTasks = [
  { id: 't1', title: 'Fertilizer Application', cropName: 'Wheat', due: '2024-01-25', priority: 'High' },
  { id: 't2', title: 'Water Level Check', cropName: 'Rice', due: '2024-01-26', priority: 'Medium' },
  { id: 't3', title: 'Pest Inspection', cropName: 'Corn', due: '2024-01-27', priority: 'Medium' },
];

/* ---------- component ---------- */
export default function PersonalizedDashboard({
  onBack,
  onViewVirtualFarm,
  onViewWeeklyTasks,
  onProgressRewards,
  onLearningHub,
  onCommunityDashboard,
  autoDemo,
}: {
  onBack?: () => void;
  onViewVirtualFarm?: () => void;
  onViewWeeklyTasks?: () => void;
  onProgressRewards?: () => void;
  onLearningHub?: () => void;
  onCommunityDashboard?: () => void;
  autoDemo?: boolean;
}) {
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [now, setNow] = useState(new Date());
  const [governmentSchemes, setGovernmentSchemes] = useState<GovernmentScheme[]>([]);
  const [isLoadingSchemes, setIsLoadingSchemes] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  // Load Kerala government schemes
  useEffect(() => {
    const loadSchemes = async () => {
      setIsLoadingSchemes(true);
      const schemes = await fetchGovernmentSchemes();
      setGovernmentSchemes(schemes.slice(0, 5));
      setIsLoadingSchemes(false);
    };
    loadSchemes();
  }, []);

  const onRefresh = useCallback(() => {
    if (autoDemo) return;
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, [autoDemo]);

  const toggleCrop = useCallback(
    (id: string) => {
      if (autoDemo) return;
      setSelectedCrop((s) => (s === id ? null : id));
    },
    [autoDemo]
  );

  const renderProgress = (value: number) => (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(100, value))}%` }]} />
    </View>
  );

  return (
    <LinearGradient colors={['#FAF3E0', '#DFF2D8']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.safe}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={autoDemo ? undefined : onBack} disabled={autoDemo}>
            <Text style={styles.headerBtn}>←</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.greeting}>Hello, {farmerData.name} 👋</Text>
            <Text style={styles.sub}>
              {now.toLocaleDateString('en-IN', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
              })}
            </Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity onPress={onRefresh} disabled={refreshing || !!autoDemo}>
              <Text style={[styles.icon, refreshing && { opacity: 0.6 }]}>⟳</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <ScrollView
          contentContainerStyle={styles.container}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          
          {/* Farm Progress */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Farm Progress</Text>
            <View style={styles.row}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Active Crops</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>87%</Text>
                <Text style={styles.statLabel}>Water Efficiency</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>92</Text>
                <Text style={styles.statLabel}>Soil Health</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>8</Text>
                <Text style={styles.statLabel}>Practices Done</Text>
              </View>
            </View>
          </View>

          {/* Crops list */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>My Crops</Text>
              <Text style={styles.sectionSub}>{cropsData.length} Active</Text>
            </View>

            <FlatList
              data={cropsData}
              keyExtractor={(i) => i.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.cropCard, selectedCrop === item.id && styles.cropCardActive]}
                  onPress={() => toggleCrop(item.id)}
                >
                  <Image source={{ uri: item.image }} style={styles.cropImage} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.cropName}>{item.name}</Text>
                    <Text style={styles.cropMeta}>{item.variety} • {item.area}</Text>

                    <View style={{ marginTop: 8 }}>
                      <View style={styles.rowBetween}>
                        <Text style={styles.smallText}>{item.daysToHarvest} days to harvest</Text>
                        <Text style={styles.smallText}>{item.taskCompletion}%</Text>
                      </View>
                      {renderProgress(item.taskCompletion)}
                    </View>

                    {selectedCrop === item.id && (
                      <View style={styles.expanded}>
                        <Text style={styles.smallText}>Planted: —</Text>
                        <Text style={styles.smallText}>Expected Harvest: —</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            />
          </View>

          {/* Upcoming Tasks */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Tasks</Text>
              <Text style={styles.sectionSub}>{upcomingTasks.length} Due Soon</Text>
            </View>

            {upcomingTasks.map((t) => (
              <View key={t.id} style={styles.taskCard}>
                <View style={styles.taskLeft}>
                  <View
                    style={[
                      styles.priorityPill,
                      t.priority === 'High'
                        ? styles.pHigh
                        : t.priority === 'Medium'
                        ? styles.pMedium
                        : styles.pLow,
                    ]}
                  >
                    <Text style={styles.priorityText}>{t.priority[0]}</Text>
                  </View>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.taskTitle}>{t.title}</Text>
                  <Text style={styles.smallText}>{t.cropName} • {t.due}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Weather */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today's Conditions</Text>
            <View style={styles.conditionsRow}>
              <View style={styles.condition}>
                <Text style={styles.conditionVal}>28°C</Text>
                <Text style={styles.smallText}>Temperature</Text>
              </View>
              <View style={styles.condition}>
                <Text style={styles.conditionVal}>65%</Text>
                <Text style={styles.smallText}>Humidity</Text>
              </View>
              <View style={styles.condition}>
                <Text style={styles.conditionVal}>2mm</Text>
                <Text style={styles.smallText}>Rainfall</Text>
              </View>
              <View style={styles.condition}>
                <Text style={styles.conditionVal}>8km</Text>
                <Text style={styles.smallText}>Visibility</Text>
              </View>
            </View>
          </View>

          {/* Schemes */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Kerala Government Schemes</Text>
              <Text style={styles.sectionSub}>{governmentSchemes.length} Active</Text>
            </View>

            {isLoadingSchemes ? (
              <View style={{ padding: 20, alignItems: 'center' }}>
                <Text style={{ color: '#666' }}>Loading schemes...</Text>
              </View>
            ) : (
              governmentSchemes.map((s) => (
                <TouchableOpacity
                  key={s.id}
                  style={styles.schemeCard}
                  onPress={() => {
                    if (s.applicationLink) {
                      Linking.openURL(s.applicationLink).catch(err =>
                        console.error('Failed to open link:', err)
                      );
                    }
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.schemeLeft}>
                    <Text style={styles.schemeIcon}>🏛️</Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.schemeName}>{s.name}</Text>
                    <Text style={{ color: '#666', fontSize: 11, marginTop: 2 }} numberOfLines={2}>
                      {s.description}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 8 }}>
                      <Text style={{ color: '#10B981', fontSize: 12, fontWeight: '600' }}>{s.amount}</Text>
                      <Text style={{ color: '#3B82F6', fontSize: 10 }}>• Tap to apply</Text>
                    </View>
                  </View>

                  <View style={{ paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#D1FAE5', borderRadius: 12 }}>
                    <Text style={{ fontSize: 11, color: '#065F46', fontWeight: '600' }}>{s.status}</Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Bottom actions — UPDATED WITH REWARDS */}
        <View style={styles.bottom}>
          
          <TouchableOpacity
            style={[styles.bottomBtn, { flex: 1 }]}
            onPress={onViewVirtualFarm}
            disabled={!!autoDemo}
          >
            <Text style={styles.bottomBtnText}>🌳 Virtual Farm</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.bottomBtn, { flex: 1, marginLeft: 8 }]}
            onPress={onViewWeeklyTasks}
            disabled={!!autoDemo}
          >
            <Text style={styles.bottomBtnText}>🗓 Weekly Tasks</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.bottomBtn, { flex: 1, marginLeft: 8 }]}
            onPress={onProgressRewards}
            disabled={!!autoDemo}
          >
            <Text style={styles.bottomBtnText}>🎁 Rewards</Text>
          </TouchableOpacity>

        </View>

      </SafeAreaView>
    </LinearGradient>
  );
}

/* ---------- styles ---------- */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 12, paddingTop: 18, backgroundColor: '#ffffffcc' },
  headerBtn: { fontSize: 20, padding: 8 },
  headerCenter: { flex: 1, alignItems: 'center' },
  greeting: { fontSize: 16, fontWeight: '700' },
  sub: { fontSize: 12, color: '#4b5563' },
  headerActions: { width: 48, alignItems: 'flex-end' },
  icon: { fontSize: 18 },

  container: { padding: 12, paddingBottom: 30 },
  card: { backgroundColor: '#0ea5e9', borderRadius: 12, padding: 12, marginBottom: 12 },
  cardTitle: { color: '#fff', fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { alignItems: 'center', flex: 1 },
  statValue: { color: '#fff', fontSize: 18, fontWeight: '700' },
  statLabel: { color: '#e6f7ff', fontSize: 12 },

  section: { marginBottom: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  sectionSub: { fontSize: 12, color: '#6b7280' },

  cropCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 10, padding: 10, alignItems: 'center', elevation: 1 },
  cropCardActive: { borderColor: '#10B981', borderWidth: 2 },
  cropImage: { width: 72, height: 64, borderRadius: 8, backgroundColor: '#eee' },
  cropName: { fontWeight: '700' },
  cropMeta: { fontSize: 12, color: '#6b7280' },
  smallText: { fontSize: 12, color: '#6b7280' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  expanded: { marginTop: 8 },

  progressTrack: { height: 8, backgroundColor: '#eef2ff', borderRadius: 8, overflow: 'hidden', marginTop: 6 },
  progressFill: { height: 8, backgroundColor: '#10B981' },

  taskCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 8 },
  taskLeft: { width: 40, alignItems: 'center' },
  priorityPill: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  pHigh: { backgroundColor: '#fee2e2' },
  pMedium: { backgroundColor: '#fff7ed' },
  pLow: { backgroundColor: '#ecfdf5' },
  priorityText: { fontWeight: '700' },
  taskTitle: { fontWeight: '600' },

  conditionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  condition: { alignItems: 'center', flex: 1, backgroundColor: '#fff', padding: 12, marginRight: 8, borderRadius: 8 },
  conditionVal: { fontWeight: '700' },

  schemeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10, padding: 10, marginBottom: 8 },
  schemeLeft: { width: 44, alignItems: 'center' },
  schemeIcon: { fontSize: 20 },
  schemeName: { fontWeight: '700' },

  bottom: { 
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 18,
    flexDirection: 'row'
  },

  bottomBtn: { 
    backgroundColor: '#10B981', 
    padding: 14, 
    borderRadius: 12, 
    alignItems: 'center' 
  },

  bottomBtnText: { 
    color: '#fff', 
    fontWeight: '700' 
  },
});
