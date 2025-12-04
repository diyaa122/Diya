import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

const MOCK_DATA = {
  level: 4,
  xp: 1280,
  xpToNext: 1500,
  greenCoins: 540,
  carbonCredits: 3.5,
  rankTier: "Silver Farmer",
  rankProgress: 28, // to next tier
  streakDays: 5,
};

const badges = [
  { id: "b1", name: "Water Saver", status: "unlocked", icon: "💧" },
  { id: "b2", name: "Soil Guardian", status: "unlocked", icon: "🛡️" },
  { id: "b3", name: "Organic Hero", status: "locked", icon: "🌱" },
  { id: "b4", name: "Carbon Smart", status: "locked", icon: "♻️" },
];

const roadmap = [
  { id: "r1", label: "Unlock Mulching Badge", xp: 200 },
  { id: "r2", label: "100 Green Coins", xp: 400 },
  { id: "r3", label: "Water Saver Badge", xp: 650 },
  { id: "r4", label: "Free Spin Token", xp: 900 },
  { id: "r5", label: "Organic Champ Tier", xp: 1200 },
];

const schemes = [
  { id: "s1", name: "Organic Farming Incentive", progress: 40 },
  { id: "s2", name: "Water Conservation Points", progress: 70 },
  { id: "s3", name: "Drip Irrigation Subsidy", progress: 100 },
];

const boosters = [
  { id: "bo1", name: "XP ×2 Booster", desc: "2x XP for next 1 hour" },
  { id: "bo2", name: "Coin Boost", desc: "+30% coins today" },
  { id: "bo3", name: "Streak Shield", desc: "Protects 1 missed day" },
];

const nextRewards = [
  {
    id: "nr1",
    task: "Do mulching on 1 plot",
    reward: "+10 XP • +5 Green Coins",
  },
  {
    id: "nr2",
    task: "Use organic pesticide once",
    reward: "+15 XP • Badge progress +5%",
  },
  {
    id: "nr3",
    task: "Log today’s irrigation",
    reward: "+5 XP • Water Saver progress",
  },
];

export default function RewardsScreen() {
  const [chestClaimed, setChestClaimed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleClaimChest = () => {
    if (chestClaimed) return;
    setChestClaimed(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1800);
  };

  return (
    <LinearGradient colors={["#F5F7EC", "#E3F2DF"]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.safe}>
        {/* Confetti overlay */}
        {showConfetti && (
          <LottieView
            source={require("../../assets/lottie/confetti.json")}
            autoPlay
            loop={false}
            style={styles.confetti}
          />
        )}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* XP Ring + Level */}
          <Animated.View entering={FadeInUp.duration(400)} style={styles.xpSection}>
            <View style={styles.xpRingWrap}>
              <LottieView
                source={require("../../assets/lottie/xp_ring.json")}
                autoPlay
                loop
                style={styles.xpRing}
              />
              <View style={styles.xpCenter}>
                <Text style={styles.levelText}>Lv {MOCK_DATA.level}</Text>
                <Text style={styles.xpText}>
                  {MOCK_DATA.xp} / {MOCK_DATA.xpToNext} XP
                </Text>
                <Text style={styles.tierText}>{MOCK_DATA.rankTier}</Text>
              </View>
            </View>
          </Animated.View>

          {/* Coins + Carbon */}
          <View style={styles.row}>
            <Animated.View
              entering={FadeInUp.delay(100)}
              style={styles.infoCard}
            >
              <Text style={styles.cardLabel}>Green Coins</Text>
              <Text style={styles.cardValue}>🪙 {MOCK_DATA.greenCoins}</Text>
              <Text style={styles.cardHint}>Earned from sustainable tasks</Text>
            </Animated.View>

            <Animated.View
              entering={FadeInUp.delay(150)}
              style={styles.infoCard}
            >
              <Text style={styles.cardLabel}>Carbon Saved</Text>
              <Text style={styles.cardValue}>
                🌱 {MOCK_DATA.carbonCredits.toFixed(1)} kg
              </Text>
              <TouchableOpacity style={styles.convertBtn}>
                <Text style={styles.convertText}>Convert → Coins</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

          {/* Rank & Progress */}
          <Animated.View entering={FadeInUp.delay(200)} style={styles.rankCard}>
            <View style={styles.rankHeader}>
              <Text style={styles.rankTitle}>Farmer Rank</Text>
              <Text style={styles.rankTier}>{MOCK_DATA.rankTier}</Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${MOCK_DATA.rankProgress}%` },
                ]}
              />
            </View>
            <Text style={styles.rankHint}>
              {MOCK_DATA.rankProgress}% progress to Gold Tier
            </Text>
          </Animated.View>

          {/* Daily Chest */}
          <Animated.View entering={FadeInUp.delay(250)} style={styles.section}>
            <Text style={styles.sectionTitle}>Daily Reward Chest</Text>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={handleClaimChest}
              style={styles.chestWrap}
            >
              <LottieView
                source={require("../../assets/lottie/treasure_chest.json")}
                autoPlay
                loop={!chestClaimed}
                style={styles.chest}
              />
              <Text style={styles.chestText}>
                {chestClaimed ? "Already claimed today 🎉" : "Tap to claim today’s reward"}
              </Text>
              {chestClaimed && (
                <Text style={styles.chestRewardText}>
                  +20 XP • +10 Coins • +1 Badge Shard
                </Text>
              )}
            </TouchableOpacity>
          </Animated.View>

          {/* Badges */}
          <Animated.View entering={FadeInUp.delay(300)} style={styles.section}>
            <Text style={styles.sectionTitle}>Your Badges</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingVertical: 4 }}
            >
              {badges.map((b) => (
                <View
                  key={b.id}
                  style={[
                    styles.badgeCard,
                    b.status === "locked" && styles.badgeLocked,
                  ]}
                >
                  <LottieView
                    source={require("../../assets/lottie/badge_glow.json")}
                    autoPlay
                    loop
                    style={styles.badgeGlow}
                  />
                  <View style={styles.badgeInner}>
                    <Text style={styles.badgeIcon}>{b.icon}</Text>
                    <Text style={styles.badgeName}>{b.name}</Text>
                    <Text
                      style={[
                        styles.badgeStatus,
                        b.status === "unlocked"
                          ? styles.badgeUnlockedText
                          : styles.badgeLockedText,
                      ]}
                    >
                      {b.status === "unlocked" ? "Unlocked" : "Locked"}
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Rewards Roadmap */}
          <Animated.View entering={FadeInUp.delay(350)} style={styles.section}>
            <Text style={styles.sectionTitle}>Rewards Roadmap</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingVertical: 4 }}
            >
              {roadmap.map((r, idx) => (
                <View key={r.id} style={styles.roadCard}>
                  <Text style={styles.roadStep}>Step {idx + 1}</Text>
                  <Text style={styles.roadLabel}>{r.label}</Text>
                  <Text style={styles.roadXp}>at {r.xp} XP</Text>
                </View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Scheme Eligibility */}
          <Animated.View entering={FadeInUp.delay(400)} style={styles.section}>
            <Text style={styles.sectionTitle}>Government Scheme Progress</Text>
            {schemes.map((s) => (
              <View key={s.id} style={styles.schemeCard}>
                <View style={styles.schemeHeader}>
                  <Text style={styles.schemeName}>{s.name}</Text>
                  <Text style={styles.schemePercent}>{s.progress}%</Text>
                </View>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${s.progress}%` },
                    ]}
                  />
                </View>
                <Text style={styles.schemeHint}>
                  {s.progress === 100
                    ? "Eligible ✔ Submit proof to claim"
                    : "Complete more sustainable tasks to reach 100%"}
                </Text>
              </View>
            ))}
          </Animated.View>

          {/* Boosters */}
          <Animated.View entering={FadeInUp.delay(450)} style={styles.section}>
            <Text style={styles.sectionTitle}>Boosters</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingVertical: 4 }}
            >
              {boosters.map((b) => (
                <View key={b.id} style={styles.boosterCard}>
                  <Text style={styles.boosterTitle}>{b.name}</Text>
                  <Text style={styles.boosterDesc}>{b.desc}</Text>
                  <TouchableOpacity style={styles.boosterBtn}>
                    <Text style={styles.boosterBtnText}>Activate</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Next Rewards from Tasks */}
          <Animated.View entering={FadeInUp.delay(500)} style={styles.section}>
            <Text style={styles.sectionTitle}>If you complete tasks today…</Text>
            {nextRewards.map((n) => (
              <View key={n.id} style={styles.nextCard}>
                <Text style={styles.nextTask}>{n.task}</Text>
                <Text style={styles.nextReward}>{n.reward}</Text>
              </View>
            ))}
          </Animated.View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "transparent",
  },
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  confetti: {
    position: "absolute",
    top: -40,
    left: 0,
    right: 0,
    height: 300,
    zIndex: 10,
    pointerEvents: "none",
  },

  xpSection: {
    alignItems: "center",
    marginBottom: 8,
    marginTop: 4,
  },
  xpRingWrap: {
    width: 220,
    height: 220,
    justifyContent: "center",
    alignItems: "center",
  },
  xpRing: {
    width: 220,
    height: 220,
  },
  xpCenter: {
    position: "absolute",
    alignItems: "center",
  },
  levelText: {
    fontSize: 26,
    fontWeight: "800",
    color: "#14532d",
  },
  xpText: {
    fontSize: 13,
    color: "#166534",
    marginTop: 4,
  },
  tierText: {
    fontSize: 12,
    color: "#4b5563",
    marginTop: 2,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  infoCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 16,
    marginHorizontal: 4,
    borderWidth: 1.5,
    borderColor: "#DCFCE7",
    shadowColor: "#14532d",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 12,
    color: "#64748b",
    marginBottom: 4,
    fontWeight: "600",
  },
  cardValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#166534",
  },
  cardHint: {
    fontSize: 11,
    color: "#6b7280",
    marginTop: 4,
  },
  convertBtn: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "#bbf7d0",
    alignSelf: "flex-start",
  },
  convertText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#166534",
  },

  rankCard: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 16,
    marginTop: 14,
    borderWidth: 1.5,
    borderColor: "#D1FAE5",
  },
  rankHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  rankTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#14532d",
  },
  rankTier: {
    fontSize: 13,
    fontWeight: "700",
    color: "#16a34a",
  },
  progressTrack: {
    height: 8,
    backgroundColor: "#e5f4e9",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 4,
  },
  progressFill: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#16a34a",
  },
  rankHint: {
    marginTop: 4,
    fontSize: 11,
    color: "#6b7280",
  },

  section: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#14532d",
    marginBottom: 8,
  },

  chestWrap: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FDE68A",
  },
  chest: {
    width: 180,
    height: 180,
  },
  chestText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#854d0e",
    marginTop: -8,
  },
  chestRewardText: {
    fontSize: 12,
    color: "#166534",
    marginTop: 4,
  },

  badgeCard: {
    width: 120,
    height: 140,
    marginRight: 10,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "#ffffff",
    borderWidth: 1.5,
    borderColor: "#BBF7D0",
  },
  badgeLocked: {
    opacity: 0.55,
  },
  badgeGlow: {
    width: 140,
    height: 140,
    position: "absolute",
    top: -15,
    left: -10,
  },
  badgeInner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  badgeName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#14532d",
    textAlign: "center",
  },
  badgeStatus: {
    fontSize: 11,
    marginTop: 4,
  },
  badgeUnlockedText: {
    color: "#16a34a",
    fontWeight: "700",
  },
  badgeLockedText: {
    color: "#9ca3af",
  },

  roadCard: {
    width: 160,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 10,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  roadStep: {
    fontSize: 11,
    color: "#6b7280",
    marginBottom: 4,
  },
  roadLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#14532d",
  },
  roadXp: {
    marginTop: 6,
    fontSize: 11,
    color: "#22c55e",
  },

  schemeCard: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1.5,
    borderColor: "#D1FAE5",
  },
  schemeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  schemeName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#14532d",
    flex: 1,
    marginRight: 8,
  },
  schemePercent: {
    fontSize: 12,
    fontWeight: "700",
    color: "#16a34a",
  },
  schemeHint: {
    fontSize: 11,
    color: "#6b7280",
    marginTop: 4,
  },

  boosterCard: {
    width: 180,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 12,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: "#DBEAFE",
  },
  boosterTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1e3a8a",
  },
  boosterDesc: {
    fontSize: 11,
    color: "#6b7280",
    marginTop: 4,
  },
  boosterBtn: {
    marginTop: 8,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#1d4ed8",
    alignItems: "center",
  },
  boosterBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#ffffff",
  },

  nextCard: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  nextTask: {
    fontSize: 13,
    fontWeight: "700",
    color: "#14532d",
  },
  nextReward: {
    fontSize: 11,
    color: "#16a34a",
    marginTop: 4,
  },
});
