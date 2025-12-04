import React, { useCallback, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput as RNTextInput,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CommunityDashboardProps {
  onViewDashboard: () => void;
  onViewVirtualFarm: () => void;
  onViewWeeklyTasks: () => void;
  onViewLearningHub: () => void;
}

export default function CommunityDashboard({
  onViewDashboard,
  onViewVirtualFarm,
  onViewWeeklyTasks,
  onViewLearningHub,
}: CommunityDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'feed' | 'challenges' | 'leaderboard'>('feed');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [notifications] = useState(3);

  const posts = [
    {
      id: '1',
      author: { name: 'Rajesh Kumar', location: 'Punjab, India', avatar: '👨‍🌾', verified: true, level: 4 },
      content:
        'Just completed installing drip irrigation in my wheat field! 💧 Reduced water usage by 40% and plants are healthier than ever. #WaterConservation',
      timestamp: '2 hours ago',
      likes: 24,
      comments: 8,
      shares: 3,
      liked: true,
      isSuccessStory: false,
    },
    {
      id: '2',
      author: { name: 'Priya Sharma', location: 'Haryana, India', avatar: '👩‍🌾', verified: false, level: 2 },
      content:
        'Can anyone help with organic pest control for tomatoes? 🍅 Looking for natural solutions. #OrganicFarming',
      timestamp: '4 hours ago',
      likes: 12,
      comments: 15,
      shares: 2,
      liked: false,
      isSuccessStory: false,
    },
    {
      id: '3',
      author: { name: 'Amit Patel', location: 'Gujarat, India', avatar: '🧑‍🌾', verified: true, level: 5 },
      content:
        'Incredible harvest this season! 🎉 30% increase in yield with sustainable practices. Soil health is the key!',
      timestamp: '6 hours ago',
      likes: 45,
      comments: 22,
      shares: 8,
      liked: true,
      isSuccessStory: true,
    },
  ];

  const challenges = [
    {
      id: 'c1',
      title: 'Zero Waste Week',
      description: 'Implement zero waste practices in your farming operations',
      duration: '7 days',
      participants: 156,
      points: 500,
      emoji: '🌱',
      difficulty: 'medium',
      status: 'active',
    },
    {
      id: 'c2',
      title: 'Smart Irrigation Challenge',
      description: 'Optimize water usage with smart irrigation techniques',
      duration: '14 days',
      participants: 89,
      points: 750,
      emoji: '💧',
      difficulty: 'hard',
      status: 'upcoming',
    },
  ];

  const leaderboard = [
    { id: 'l1', name: 'Suresh Reddy', location: 'Telangana', avatar: '🏆', level: 6, points: 2450, rank: 1 },
    { id: 'l2', name: 'Kavitha Singh', location: 'Karnataka', avatar: '🥈', level: 5, points: 2180, rank: 2 },
    { id: 'l3', name: 'Ravi Kumar', location: 'Punjab', avatar: '🥉', level: 4, points: 1890, rank: 3 },
  ];

  const handleCreatePost = useCallback(() => {
    if (newPostContent.trim()) {
      // in real app you would send to backend / update state
      setNewPostContent('');
      setShowCreatePost(false);
    }
  }, [newPostContent]);

  return (
    <LinearGradient colors={['#FAF3E0', '#DFF2D8']} style={{ flex: 1 }}>
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>

        <View style={styles.headerTitle}>
          <Text style={styles.title}>Community</Text>
          <Text style={styles.subtitle}>Connect & Learn Together 🌾</Text>
        </View>

        <View style={styles.rightContainer}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>{'🔔'}</Text>
            {notifications > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{notifications}</Text></View>}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts, farmers, or topics..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#6b7280"
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tabItem, selectedTab === 'feed' && styles.tabItemActive]}
          onPress={() => setSelectedTab('feed')}
        >
          <Text style={[styles.tabText, selectedTab === 'feed' && styles.tabTextActive]}>Feed</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, selectedTab === 'challenges' && styles.tabItemActive]}
          onPress={() => setSelectedTab('challenges')}
        >
          <Text style={[styles.tabText, selectedTab === 'challenges' && styles.tabTextActive]}>Challenges</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, selectedTab === 'leaderboard' && styles.tabItemActive]}
          onPress={() => setSelectedTab('leaderboard')}
        >
          <Text style={[styles.tabText, selectedTab === 'leaderboard' && styles.tabTextActive]}>Leaderboard</Text>
        </TouchableOpacity>
      </View>

      {selectedTab === 'feed' ? (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.author.avatar}</Text>
                </View>
                <View style={styles.postMeta}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.postAuthor}>{item.author.name}</Text>
                    <View style={styles.levelBadge}><Text style={styles.levelText}>Lv.{item.author.level}</Text></View>
                  </View>
                  <Text style={styles.postSub}>{`${item.author.location} • ${item.timestamp}`}</Text>
                </View>
              </View>

              <Text style={styles.postContent}>{item.content}</Text>

              {item.isSuccessStory && <View style={styles.success}><Text>🏆 Success Story</Text></View>}

              <View style={styles.postActions}>
                <TouchableOpacity style={styles.actionButton}><Text style={item.liked ? styles.likeActive : styles.actionText}>❤️ {item.likes}</Text></TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}><Text style={styles.actionText}>💬 {item.comments}</Text></TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}><Text style={styles.actionText}>🔁 {item.shares}</Text></TouchableOpacity>
              </View>
            </View>
          )}
          ListHeaderComponent={
            <View style={{ paddingHorizontal: 12 }}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Trending Now</Text>
                <View style={styles.trendingCard}>
                  {['Drip Irrigation Setup', 'Organic Pesticides', 'Soil pH Testing'].map((t, i) => (
                    <View key={t} style={styles.trendingRow}>
                      <Text style={styles.trendingText}>#{t}</Text>
                      <Text style={styles.trendingMeta}>{`${23 - i * 5} posts • Farming`}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          }
          ListFooterComponent={
            <View style={styles.content}>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Community Resources</Text>
                <View style={styles.resourcesRow}>
                  <TouchableOpacity style={styles.resourceCard}><Text>📚 Guides & Tutorials</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.resourceCard}><Text>❓ FAQ</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.resourceCard}><Text>📞 Expert Support</Text></TouchableOpacity>
                  <TouchableOpacity style={styles.resourceCard}><Text>💬 Help Chat</Text></TouchableOpacity>
                </View>
              </View>
            </View>
          }
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {selectedTab === 'challenges' && (
            <View style={styles.section}>
              {challenges.map((c) => (
                <View key={c.id} style={styles.challengeCard}>
                  <View style={styles.challengeLeft}>
                    <Text style={styles.challengeEmoji}>{c.emoji}</Text>
                  </View>
                  <View style={styles.challengeBody}>
                    <View style={styles.challengeHeader}>
                      <Text style={styles.challengeTitle}>{c.title}</Text>
                      <View style={[styles.challengeBadge, c.difficulty === 'hard' ? styles.badgeHard : styles.badgeMedium]}>
                        <Text style={styles.challengeBadgeText}>{c.difficulty}</Text>
                      </View>
                    </View>
                    <Text style={styles.challengeDesc}>{c.description}</Text>
                    <View style={styles.challengeMeta}>
                      <Text style={styles.metaText}>{c.duration}</Text>
                      <Text style={styles.metaText}>{`${c.participants} joined`}</Text>
                      <Text style={styles.metaText}>{`${c.points} pts`}</Text>
                    </View>
                    <View style={styles.challengeFooter}>
                      <TouchableOpacity style={styles.outlineButton} disabled={c.status !== 'active'}>
                        <Text style={styles.outlineButtonText}>{c.status === 'active' ? 'Join Challenge' : 'Notify Me'}</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}

          {selectedTab === 'leaderboard' && (
            <View style={styles.section}>
              {leaderboard.map((l) => (
                <View key={l.id} style={[styles.leaderCard, l.rank === 1 ? styles.rankOne : l.rank === 2 ? styles.rankTwo : styles.rankThree]}>
                  <View style={styles.leaderLeft}>
                    <Text style={styles.leaderAvatar}>{l.avatar}</Text>
                    <View style={styles.rankCircle}><Text style={styles.rankText}>#{l.rank}</Text></View>
                  </View>
                  <View style={styles.leaderBody}>
                    <View style={styles.leaderHeader}>
                      <Text style={styles.leaderName}>{l.name}</Text>
                      <Text style={styles.leaderPoints}>{l.points.toLocaleString()}</Text>
                    </View>
                    <Text style={styles.leaderSub}>{`${l.location} • Lv.${l.level}`}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Community Resources (kept here for non-feed tabs too) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Community Resources</Text>
            <View style={styles.resourcesRow}>
              <TouchableOpacity style={styles.resourceCard}><Text>📚 Guides & Tutorials</Text></TouchableOpacity>
              <TouchableOpacity style={styles.resourceCard}><Text>❓ FAQ</Text></TouchableOpacity>
              <TouchableOpacity style={styles.resourceCard}><Text>📞 Expert Support</Text></TouchableOpacity>
              <TouchableOpacity style={styles.resourceCard}><Text>💬 Help Chat</Text></TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      )}

      {/* Floating Create Post Button */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={() => setShowCreatePost(true)}>
          <Text style={styles.fabText}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* Create Post Modal */}
      <Modal visible={showCreatePost} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Create Post</Text>
              <TouchableOpacity onPress={() => setShowCreatePost(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <RNTextInput
              style={styles.textarea}
              placeholder="Share your farming experience..."
              value={newPostContent}
              onChangeText={setNewPostContent}
              multiline
              numberOfLines={4}
              placeholderTextColor="#6b7280"
            />

            <View style={styles.modalFooter}>
              <TouchableOpacity style={[styles.actionPrimary, !newPostContent.trim() && styles.disabled]} onPress={handleCreatePost} disabled={!newPostContent.trim()}>
                <Text style={styles.actionPrimaryText}>Post</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? 30 : 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  iconButton: { 
    padding: 10, 
    backgroundColor: '#ECFDF5', 
    borderRadius: 12,
    position: 'relative',
  },
  iconText: { fontSize: 20 },
  headerTitle: { flex: 1, alignItems: 'center' as const },
  title: { fontSize: 22, fontWeight: '800', color: '#1F2937', letterSpacing: -0.5 },
  subtitle: { fontSize: 13, color: '#6B7280', marginTop: 2, fontWeight: '500' },
  rightContainer: { width: 50, alignItems: 'flex-end' as const },
  badge: { 
    position: 'absolute', 
    right: 6, 
    top: 6, 
    backgroundColor: '#EF4444', 
    borderRadius: 12, 
    paddingHorizontal: 6, 
    paddingVertical: 2,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  badgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },

  searchRow: { paddingHorizontal: 16, paddingVertical: 12 },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 48,
    color: '#111827',
    fontSize: 15,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  tabs: { flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12, gap: 10 },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  tabItemActive: { 
    backgroundColor: '#ECFDF5', 
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  tabText: { color: '#6B7280', fontSize: 15, fontWeight: '600' },
  tabTextActive: { color: '#047857', fontWeight: '800' },

  content: { paddingBottom: 120, paddingHorizontal: 16 },

  section: { marginVertical: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 12, color: '#1F2937', letterSpacing: -0.3 },
  trendingCard: { 
    backgroundColor: '#FEF3C7', 
    borderRadius: 14, 
    padding: 16,
    borderWidth: 2,
    borderColor: '#FCD34D',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  trendingRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  trendingText: { color: '#92400E', fontWeight: '700', fontSize: 15 },
  trendingMeta: { color: '#78716C', fontSize: 13, fontWeight: '600' },

  postCard: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { 
    width: 52, 
    height: 52, 
    borderRadius: 26, 
    backgroundColor: '#F0FDF4', 
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#D1FAE5',
  },
  avatarText: { fontSize: 24 },
  postMeta: { marginLeft: 12, flex: 1 },
  postAuthor: { fontWeight: '700', fontSize: 16, color: '#111827' },
  postSub: { color: '#6B7280', fontSize: 13, marginTop: 2, fontWeight: '500' },
  levelBadge: { 
    marginLeft: 8, 
    backgroundColor: '#EEF2FF', 
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  levelText: { fontSize: 12, color: '#4338CA', fontWeight: '700' },

  postContent: { color: '#374151', marginBottom: 12, fontSize: 15, lineHeight: 22, fontWeight: '500' },
  success: { 
    backgroundColor: '#FEF3C7', 
    padding: 10, 
    borderRadius: 10, 
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  postActions: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    borderTopWidth: 2, 
    borderTopColor: '#F3F4F6', 
    paddingTop: 12,
    marginTop: 8,
  },
  actionButton: { 
    paddingVertical: 8, 
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  actionText: { color: '#6B7280', fontWeight: '600', fontSize: 14 },
  likeActive: { color: '#EF4444', fontWeight: '700' },

  challengeCard: { 
    flexDirection: 'row', 
    backgroundColor: '#FFFFFF', 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  challengeLeft: { 
    width: 60, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    marginRight: 12,
  },
  challengeEmoji: { fontSize: 32 },
  challengeBody: { flex: 1 },
  challengeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  challengeTitle: { fontWeight: '800', fontSize: 16, color: '#111827', flex: 1, letterSpacing: -0.2 },
  challengeBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  badgeHard: { backgroundColor: '#FEE2E2', borderWidth: 1, borderColor: '#FCA5A5' },
  badgeMedium: { backgroundColor: '#FEF3C7', borderWidth: 1, borderColor: '#FCD34D' },
  challengeBadgeText: { fontSize: 12, fontWeight: '800', color: '#78716C' },
  challengeDesc: { color: '#6B7280', marginVertical: 8, fontSize: 14, lineHeight: 20, fontWeight: '500' },
  challengeMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  metaText: { color: '#9CA3AF', fontSize: 13, fontWeight: '600' },
  challengeFooter: { marginTop: 8 },
  outlineButton: { 
    borderWidth: 2, 
    borderColor: '#10B981', 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
  },
  outlineButtonText: { color: '#047857', fontWeight: '700', fontSize: 15, textAlign: 'center' },

  leaderCard: { 
    flexDirection: 'row', 
    backgroundColor: '#FFFFFF', 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  leaderLeft: { width: 80, alignItems: 'center', justifyContent: 'center' },
  leaderAvatar: { fontSize: 36 },
  rankCircle: { 
    marginTop: 8, 
    backgroundColor: '#F3F4F6', 
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  rankText: { fontSize: 13, fontWeight: '800', color: '#374151' },
  leaderBody: { flex: 1, paddingLeft: 12, justifyContent: 'center' },
  leaderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  leaderName: { fontWeight: '800', fontSize: 17, color: '#111827', letterSpacing: -0.3 },
  leaderPoints: { color: '#10B981', fontWeight: '900', fontSize: 16 },
  leaderSub: { color: '#6B7280', fontSize: 13, fontWeight: '600' },
  rankOne: { borderColor: '#FBBF24', borderWidth: 3, backgroundColor: '#FFFBEB' },
  rankTwo: { borderColor: '#D1D5DB', borderWidth: 3, backgroundColor: '#F8FAFC' },
  rankThree: { borderColor: '#FB923C', borderWidth: 3, backgroundColor: '#FFF7ED' },

  resourcesRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  resourceCard: { 
    width: '48%', 
    backgroundColor: '#FFFFFF', 
    padding: 16, 
    borderRadius: 14, 
    marginBottom: 12, 
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  fabContainer: { position: 'absolute', right: 20, bottom: 90 },
  fab: { 
    width: 64, 
    height: 64, 
    borderRadius: 32, 
    backgroundColor: '#10B981', 
    alignItems: 'center', 
    justifyContent: 'center', 
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  fabText: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold' },

  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { 
    backgroundColor: '#FFFFFF', 
    padding: 20, 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#1F2937', letterSpacing: -0.3 },
  modalClose: { fontSize: 24, color: '#6B7280', fontWeight: 'bold' },
  textarea: { 
    backgroundColor: '#F9FAFB', 
    minHeight: 120, 
    borderRadius: 12, 
    padding: 14, 
    marginTop: 12, 
    textAlignVertical: 'top',
    fontSize: 15,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    color: '#111827',
  },
  modalFooter: { marginTop: 16, alignItems: 'flex-end' },
  actionPrimary: { 
    backgroundColor: '#10B981', 
    paddingHorizontal: 24, 
    paddingVertical: 14, 
    borderRadius: 12,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  actionPrimaryText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16, letterSpacing: 0.3 },
  disabled: { opacity: 0.5 },

  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 64,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navButton: { alignItems: 'center', justifyContent: 'center' },
  navActive: { backgroundColor: '#10B981', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
});