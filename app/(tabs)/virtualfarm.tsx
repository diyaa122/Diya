import React, { useCallback, useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  icon?: string; // emoji
}

interface WeekData {
  week: number;
  title: string;
  description: string;
  backgroundImage: string;
  tasks: Task[];
  farmElements: { key: string; style: any; child?: React.ReactNode }[];
}

const weeklyData: WeekData[] = [
  {
    week: 1,
    title: 'Starting Your Journey',
    description: 'Fresh plowed fields ready for planting',
    backgroundImage:
      'https://images.unsplash.com/photo-1741665604513-392643cd42fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tasks: [
      { id: '1-1', title: 'Prepare Soil', description: 'Test soil pH and prepare beds', completed: false, icon: '🌱' },
      { id: '1-2', title: 'Plant Seeds', description: 'Sow seeds in prepared rows', completed: false, icon: '🎯' },
      { id: '1-3', title: 'Initial Watering', description: 'Water newly planted seeds', completed: false, icon: '💧' },
    ],
    farmElements: [
      { key: 'seedlings-1', style: { position: 'absolute', bottom: 120, left: 24, width: 32, height: 8, backgroundColor: '#b45309', borderRadius: 6, opacity: 0.8 } },
      { key: 'seedlings-2', style: { position: 'absolute', bottom: 100, left: 48, width: 24, height: 8, backgroundColor: '#b45309', borderRadius: 6, opacity: 0.7 } },
      { key: 'seedlings-3', style: { position: 'absolute', bottom: 110, right: 80, width: 40, height: 8, backgroundColor: '#b45309', borderRadius: 6, opacity: 0.75 } },
    ],
  },
  {
    week: 2,
    title: 'First Growth',
    description: 'Green sprouts emerging from the soil',
    backgroundImage:
      'https://images.unsplash.com/photo-1649146804404-f96d84a76c29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tasks: [
      { id: '2-1', title: 'Install Irrigation', description: 'Set up water channels', completed: false, icon: '💧' },
      { id: '2-2', title: 'Start Composting', description: 'Begin organic waste composting', completed: false, icon: '🌿' },
      { id: '2-3', title: 'Monitor Growth', description: 'Check plant development daily', completed: false, icon: '🎯' },
    ],
    farmElements: [
      { key: 'sprouts-1', style: { position: 'absolute', bottom: 120, left: 24, width: 48, height: 32, backgroundColor: '#86efac', borderRadius: 24, opacity: 0.8 } },
      { key: 'sprouts-2', style: { position: 'absolute', bottom: 100, left: 96, width: 40, height: 24, backgroundColor: '#34d399', borderRadius: 20, opacity: 0.7 } },
      { key: 'sprouts-3', style: { position: 'absolute', bottom: 110, right: 64, width: 56, height: 32, backgroundColor: '#86efac', borderRadius: 28, opacity: 0.75 } },
      { key: 'irrigation', style: { position: 'absolute', bottom: 80, left: width * 0.5 - 80, width: 160, height: 6, backgroundColor: '#60a5fa', borderRadius: 4, opacity: 0.6 } },
      { key: 'compost', style: { position: 'absolute', bottom: 48, right: 32, width: 24, height: 24, backgroundColor: '#d97706', borderRadius: 6, opacity: 0.9 } },
    ],
  },
  {
    week: 3,
    title: 'Healthy Development',
    description: 'Fuller crops with defined pathways',
    backgroundImage:
      'https://images.unsplash.com/photo-1738598665698-7fd7af4b5e0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tasks: [
      { id: '3-1', title: 'Install Drip System', description: 'Upgrade to efficient watering', completed: false, icon: '💧' },
      { id: '3-2', title: 'Create Pathways', description: 'Define walking paths between crops', completed: false, icon: '🎯' },
      { id: '3-3', title: 'Natural Pest Control', description: 'Introduce beneficial insects', completed: false, icon: '🪲' },
    ],
    farmElements: [
      { key: 'crops-1', style: { position: 'absolute', bottom: 120, left: 16, width: 160, height: 120, backgroundColor: '#16a34a', borderRadius: 12, opacity: 0.85 } },
      { key: 'crops-2', style: { position: 'absolute', bottom: 100, left: 200, width: 140, height: 100, backgroundColor: '#15803d', borderRadius: 10, opacity: 0.8 } },
      { key: 'pathway-1', style: { position: 'absolute', bottom: 60, left: 24, width: 240, height: 8, backgroundColor: '#f6e05e', borderRadius: 6, opacity: 0.5 } },
      { key: 'drip-system', style: { position: 'absolute', bottom: 140, left: width * 0.5 - 20, width: 40, height: 40, backgroundColor: '#0ea5e9', borderRadius: 8, opacity: 0.7 } },
    ],
  },
  {
    week: 4,
    title: 'Harvest Ready',
    description: 'Lush, mature crops with environmental balance',
    backgroundImage:
      'https://images.unsplash.com/photo-1649620537042-77f0f361d773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tasks: [
      { id: '4-1', title: 'Harvest Crops', description: 'Collect mature vegetables', completed: false, icon: '🏆' },
      { id: '4-2', title: 'Plant Trees', description: 'Add fruit trees for sustainability', completed: false, icon: '🌳' },
      { id: '4-3', title: 'Wildlife Habitat', description: 'Create spaces for beneficial wildlife', completed: false, icon: '🐦' },
    ],
    farmElements: [
      { key: 'mature-crops-1', style: { position: 'absolute', bottom: 120, left: 12, width: 220, height: 180, backgroundColor: '#14532d', borderRadius: 16, opacity: 0.9 } },
      { key: 'tree-1', style: { position: 'absolute', bottom: 200, left: 80, width: 24, height: 48, backgroundColor: '#14532d', borderRadius: 12, opacity: 0.85 } },
      { key: 'water-tank', style: { position: 'absolute', bottom: 36, left: width * 0.5 - 24, width: 48, height: 48, backgroundColor: '#1e40af', borderRadius: 24, opacity: 0.75 } },
    ],
  },
];

interface VirtualFarmProps {
  onNext?: () => void;
}

export default function VirtualFarm({  onNext }: VirtualFarmProps) {
  const [currentWeek, setCurrentWeek] = useState<number>(1);
  const [tasksState, setTasksState] = useState<Record<string, boolean>>({});
  const [weekProgress, setWeekProgress] = useState<number>(0);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);

  const celebrationAnim = useRef(new Animated.Value(0)).current;

  const currentData = weeklyData[currentWeek - 1];
  const completedCount = currentData.tasks.filter((t) => !!tasksState[t.id]).length;
  const totalTasks = currentData.tasks.length;

  useEffect(() => {
    const progress = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);
    setWeekProgress(progress);

    if (progress === 100 && !showCelebration) {
      setShowCelebration(true);
      Animated.sequence([
        Animated.timing(celebrationAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
        Animated.delay(1400),
        Animated.timing(celebrationAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]).start(() => setShowCelebration(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedCount, totalTasks]);

  const handleTaskToggle = useCallback((taskId: string) => {
    setTasksState((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  }, []);

  const handleNextWeek = useCallback(() => {
    if (currentWeek < weeklyData.length && weekProgress === 100) {
      setCurrentWeek((w) => w + 1);
      // reset tasks for new week
    }
  }, [currentWeek, weekProgress]);

  const handlePrevWeek = useCallback(() => {
    if (currentWeek > 1) setCurrentWeek((w) => w - 1);
  }, [currentWeek]);

  return (
    <View style={styles.container}>
      <ImageBackground source={{ uri: currentData.backgroundImage }} style={styles.background} resizeMode="cover">
        <View style={styles.overlay} />

        {/* Farm elements */}
        {currentData.farmElements.map((el) => (
          <View key={el.key} style={el.style}>
            {el.child || null}
          </View>
        ))}

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerCenter}>
            <Text style={styles.weekText}>Week {currentWeek}</Text>
            <Text style={styles.weekTitle}>{currentData.title}</Text>
            <Text style={styles.weekDesc}>{currentData.description}</Text>
          </View>

          <View style={styles.headerBtnPlaceholder} />
        </View>

        {/* Bottom compact UI */}
        <View style={styles.bottomCard}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Week {currentWeek} Progress</Text>
            <Text style={styles.progressCount}>{completedCount}/{totalTasks}</Text>
          </View>

          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${weekProgress}%` }]} />
          </View>

          <View style={styles.tasksGrid}>
            {currentData.tasks.map((task) => {
              const done = !!tasksState[task.id];
              return (
                <TouchableOpacity
                  key={task.id}
                  style={[styles.taskTile, done ? styles.taskDone : styles.taskPending]}
                  onPress={() => handleTaskToggle(task.id)}
                >
                  <View style={[styles.iconWrap, done ? styles.iconDone : styles.iconPending]}>
                    <Text style={styles.iconText}>{done ? '✅' : task.icon || '🔧'}</Text>
                  </View>
                  <Text style={[styles.taskTitle, done && styles.taskTitleDone]} numberOfLines={2}>{task.title}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Next / Prev controls */}
        <View style={styles.controls}>
          <TouchableOpacity onPress={handlePrevWeek} disabled={currentWeek === 1} style={[styles.ctrlBtn, currentWeek === 1 && styles.ctrlDisabled]}>
            <Text style={styles.ctrlText}>←</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleNextWeek} disabled={currentWeek === weeklyData.length || weekProgress < 100} style={[styles.nextBtn, (currentWeek === weeklyData.length || weekProgress < 100) && styles.ctrlDisabled]}>
            <Text style={styles.nextBtnText}>{currentWeek < weeklyData.length ? `Advance to Week ${currentWeek + 1} →` : 'Final Week'}</Text>
          </TouchableOpacity>
        </View>

        {/* Celebration overlay */}
        {showCelebration && (
          <Animated.View pointerEvents="none" style={[styles.celebration, { opacity: celebrationAnim, transform: [{ scale: celebrationAnim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }]}>
            <View style={styles.awardCircle}>
              <Text style={styles.awardEmoji}>🏆</Text>
            </View>
            <Text style={styles.celebrationTitle}>Week {currentWeek} Complete! 🎉</Text>
            <Text style={styles.celebrationSub}>{currentWeek < weeklyData.length ? 'Your farm is growing beautifully!' : 'You completed the final week!'}</Text>
          </Animated.View>
        )}
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },

  header: { position: 'absolute', top: Platform.OS === 'android' ? 36 : 56, left: 16, right: 16, zIndex: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 24 },
  headerBtnText: { color: '#fff', fontSize: 18 },
  headerCenter: { flex: 1, alignItems: 'center' },
  weekText: { color: '#D1FAE5', fontWeight: '700' },
  weekTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 4 },
  weekDesc: { color: '#E6E6E6', fontSize: 12, marginTop: 2, textAlign: 'center' },
  headerBtnPlaceholder: { width: 40 },

  bottomCard: { position: 'absolute', left: 12, right: 12, bottom: 18, backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 12, padding: 12, zIndex: 12 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  progressLabel: { fontSize: 12, color: '#064E3B', fontWeight: '700' },
  progressCount: { fontSize: 12, color: '#065f46', fontWeight: '700' },
  progressBarTrack: { height: 8, backgroundColor: '#EFF6FF', borderRadius: 8, overflow: 'hidden', marginBottom: 10 },
  progressBarFill: { height: 8, backgroundColor: '#10B981' },

  tasksGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  taskTile: { flex: 1, marginHorizontal: 6, padding: 8, borderRadius: 8, alignItems: 'center' },
  taskPending: { backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#E5E7EB' },
  taskDone: { backgroundColor: '#ECFDF5', borderWidth: 1, borderColor: '#D1FAE5' },
  iconWrap: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  iconPending: { backgroundColor: '#9CA3AF' },
  iconDone: { backgroundColor: '#10B981' },
  iconText: { color: '#fff' },
  taskTitle: { fontSize: 12, textAlign: 'center', color: '#111' },
  taskTitleDone: { color: '#065f46', textDecorationLine: 'line-through' },

  controls: { position: 'absolute', bottom: 110, left: 12, right: 12, zIndex: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ctrlBtn: { padding: 12, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 10 },
  ctrlDisabled: { opacity: 0.4 },
  ctrlText: { color: '#fff', fontWeight: '700' },
  nextBtn: { paddingVertical: 12, paddingHorizontal: 16, backgroundColor: '#10B981', borderRadius: 10 },
  nextBtnText: { color: '#fff', fontWeight: '700' },

  celebration: { position: 'absolute', top: height * 0.25, left: 24, right: 24, backgroundColor: 'rgba(0,0,0,0.6)', padding: 18, borderRadius: 12, alignItems: 'center', zIndex: 50 },
  awardCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#FDE68A', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  awardEmoji: { fontSize: 36 },
  celebrationTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  celebrationSub: { color: '#fff', marginTop: 6 },
});