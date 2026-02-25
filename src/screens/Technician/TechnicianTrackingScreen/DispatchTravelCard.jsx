import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  Animated,
  StyleSheet,
  Dimensions,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSelector } from "react-redux";
import { clearRunningJob } from "../../../redux/slices/runningJobSlice";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 32;

// ─── Pulsing Live Dot ────────────────────────────────────────────────────────
const PulseDot = () => {
  const ring1 = useRef(new Animated.Value(1)).current;
  const ring1Opacity = useRef(new Animated.Value(0.5)).current;
  const ring2 = useRef(new Animated.Value(1)).current;
  const ring2Opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulse = (scaleRef, opacityRef, delay, baseOpacity) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(scaleRef, { toValue: 2.4, duration: 1000, useNativeDriver: true }),
            Animated.timing(opacityRef, { toValue: 0, duration: 1000, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(scaleRef, { toValue: 1, duration: 0, useNativeDriver: true }),
            Animated.timing(opacityRef, { toValue: baseOpacity, duration: 0, useNativeDriver: true }),
          ]),
        ])
      ).start();

    pulse(ring1, ring1Opacity, 0, 0.5);
    pulse(ring2, ring2Opacity, 400, 0.3);
  }, []);

  return (
    <View style={styles.pulseContainer}>
      <Animated.View style={[styles.pulseRing, { transform: [{ scale: ring1 }], opacity: ring1Opacity }]} />
      <Animated.View style={[styles.pulseRing, styles.pulseRing2, { transform: [{ scale: ring2 }], opacity: ring2Opacity }]} />
      <View style={styles.pulseCore} />
    </View>
  );
};

// ─── Animated Route with Sliding Car ─────────────────────────────────────────
const AnimatedRoute = () => {
  const carX = useRef(new Animated.Value(0)).current;
  const dash0 = useRef(new Animated.Value(0.3)).current;
  const dash1 = useRef(new Animated.Value(0.3)).current;
  const dash2 = useRef(new Animated.Value(0.3)).current;
  const dash3 = useRef(new Animated.Value(0.3)).current;
  const dash4 = useRef(new Animated.Value(0.3)).current;
  const dash5 = useRef(new Animated.Value(0.3)).current;
  const dashAnims = [dash0, dash1, dash2, dash3, dash4, dash5];

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(carX, { toValue: CARD_WIDTH - 96, duration: 2800, useNativeDriver: true }),
        Animated.timing(carX, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.delay(400),
      ])
    ).start();

    dashAnims.forEach((anim, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 180),
          Animated.timing(anim, { toValue: 1, duration: 280, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0.3, duration: 380, useNativeDriver: true }),
          Animated.delay((dashAnims.length - i) * 180),
        ])
      ).start();
    });
  }, []);

  return (
    <View style={styles.routeWrapper}>
      <View style={styles.routeOrigin}>
        <View style={styles.routeOriginInner} />
      </View>

      <View style={styles.routeDashRow}>
        {dashAnims.map((anim, i) => (
          <Animated.View key={i} style={[styles.routeDash, { opacity: anim }]} />
        ))}
      </View>

      <Ionicons name="location" size={20} color="#ef4444" />

      {/* Sliding car bubble */}
      <Animated.View style={[styles.routeCarWrap, { transform: [{ translateX: carX }] }]}>
        <View style={styles.routeCarBubble}>
          <Ionicons name="car-sport" size={12} color="#fff" />
        </View>
      </Animated.View>
    </View>
  );
};

// ─── Tappable Action Button ───────────────────────────────────────────────────
const ActionBtn = ({ icon, label, onPress, iconColor, bgColor }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const press = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.86, duration: 80, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, tension: 260, friction: 5, useNativeDriver: true }),
    ]).start();
    onPress?.();
  };
  return (
    <TouchableOpacity onPress={press} activeOpacity={1} style={styles.actionOuter}>
      <Animated.View style={[styles.actionCircle, { backgroundColor: bgColor, transform: [{ scale }] }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </Animated.View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const DispatchTravelCard = ({ setIssueVisible, setTechnisianReached }) => {
  const runningJob = useSelector((state) => state.runningJob.runningJob);

  const slideY = useRef(new Animated.Value(50)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const navScale = useRef(new Animated.Value(1)).current;
  const etaScale = useRef(new Animated.Value(1)).current;
  const [eta, setEta] = useState(12);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(slideY, { toValue: 0, tension: 60, friction: 11, useNativeDriver: true }),
      Animated.timing(fade, { toValue: 1, duration: 450, useNativeDriver: true }),
    ]).start();

    const t = setInterval(() => {
      setEta((v) => {
        const next = v > 1 ? v - 1 : 15;
        Animated.sequence([
          Animated.timing(etaScale, { toValue: 1.35, duration: 140, useNativeDriver: true }),
          Animated.spring(etaScale, { toValue: 1, tension: 200, useNativeDriver: true }),
        ]).start();
        return next;
      });
    }, 60000);
    return () => clearInterval(t);
  }, []);

  const openNav = async () => {
    Animated.sequence([
      Animated.timing(navScale, { toValue: 0.95, duration: 90, useNativeDriver: true }),
      Animated.spring(navScale, { toValue: 1, tension: 220, friction: 5, useNativeDriver: true }),
    ]).start();
    const lat = runningJob?.clientLocation?.lat;
    const lng = runningJob?.clientLocation?.lng;
    await Linking.openURL(`google.navigation:q=${lat},${lng}&mode=d`);
  };

  return (
    // NOTE: No flex:1 or screen-level wrapper — fits naturally inside parent's flex-1 View
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View style={[styles.card, { opacity: fade, transform: [{ translateY: slideY }] }]}>

        {/* ── HEADER ───────────────────────────────────────── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <PulseDot />
            <View style={styles.headerTexts}>
              <Text style={styles.headerTitle}>On the Way</Text>
              <Text style={styles.headerSub}>Heading to customer</Text>
            </View>
          </View>

          <View style={styles.etaPill}>
            <Animated.Text style={[styles.etaNum, { transform: [{ scale: etaScale }] }]}>
              {eta}
            </Animated.Text>
            <Text style={styles.etaMin}>MIN</Text>
          </View>
        </View>

        {/* ── SEPARATOR ────────────────────────────────────── */}
        <View style={styles.sep} />

        {/* ── CUSTOMER ─────────────────────────────────────── */}
        <View style={styles.customerRow}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color="#6366f1" />
          </View>
          <View style={styles.customerInfo}>
            <Text style={styles.customerName} numberOfLines={1}>
              {runningJob?.customerName ?? "Customer Name"}
            </Text>
            <Text style={styles.customerSvc} numberOfLines={1}>
              {runningJob?.serviceName ?? "Service Type"}
            </Text>
          </View>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveTxt}>LIVE</Text>
          </View>
        </View>

        {/* ── ROUTE ────────────────────────────────────────── */}
        <View style={styles.routeCard}>
          <View style={styles.routeTopLabels}>
            <Text style={styles.routeLabel}>📍 You</Text>
            <Text style={styles.routeLabel}>🏠 Destination</Text>
          </View>
          <AnimatedRoute />
        </View>

        {/* ── ACTION BUTTONS ───────────────────────────────── */}
        <View style={styles.actionsRow}>
          <ActionBtn
            icon="call"
            label="Call"
            onPress={() => Linking.openURL(`tel:${runningJob?.phone}`)}
            iconColor="#16a34a"
            bgColor="#dcfce7"
          />
          <ActionBtn
            icon="chatbubble-ellipses"
            label="Message"
            onPress={() => Linking.openURL(`sms:${runningJob?.phone}`)}
            iconColor="#0284c7"
            bgColor="#e0f2fe"
          />
          <ActionBtn
            icon="pause-circle"
            label="Stop Tracking"
            onPress={() => {
              Alert.alert(
                "Stop Tracking?",
                "Are you sure you want to stop this job tracking?",
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Stop",
                    style: "destructive",
                    onPress: () => {
                      setIssueVisible(true)

                      // 🧹 Clear Redux Running Job
                      // dispatch(clearRunningJob());
                      // ❌ Stop Foreground Service
                      // ForegroundLocation.stop();



                      // 🔁 Reset UI Status
                      // setCurrentStatus("approved");

                      // 🏠 Navigate back to home (change if needed)
                      // safeReset("home");
                    }
                  }
                ]
              );
            }}
            iconColor="#dc2626"
            bgColor="#fee2e2"
          />

          <ActionBtn
            icon="checkmark-done-circle"
            label="Reached"
            onPress={() => {
            setTechnisianReached(true)
              }}
            iconColor="#16a34a"
            bgColor="#dcfce7"
          />
        </View>

        {/* ── NAVIGATE CTA ─────────────────────────────────── */}
        <Animated.View style={{ transform: [{ scale: navScale }] }}>
          <TouchableOpacity onPress={openNav} activeOpacity={0.92} style={styles.navBtn}>
            <View style={styles.navLeft}>
              <View style={styles.navIconBox}>
                <Ionicons name="navigate" size={17} color="#6366f1" />
              </View>
              <Text style={styles.navBtnTxt}>Resume Navigation</Text>
            </View>
            <View style={styles.navArrowBox}>
              <Ionicons name="arrow-forward" size={15} color="#6366f1" />
            </View>
          </TouchableOpacity>
        </Animated.View>

      </Animated.View>
    </ScrollView>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // Scroll wrapper — no flex:1, just padding
  scroll: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    gap: 14,
    ...Platform.select({
      ios: {
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
      },
      android: { elevation: 9 },
    }),
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerTexts: { gap: 1 },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 11,
    color: "#94a3b8",
    fontWeight: "500",
  },

  // Pulse dot
  pulseContainer: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  pulseRing: {
    position: "absolute",
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#22c55e",
  },
  pulseRing2: { width: 14, height: 14, borderRadius: 7 },
  pulseCore: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#22c55e" },

  // ETA pill
  etaPill: {
    backgroundColor: "#6366f1",
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 9,
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.38,
        shadowRadius: 9,
      },
      android: { elevation: 7 },
    }),
  },
  etaNum: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -1,
    lineHeight: 26,
  },
  etaMin: {
    fontSize: 9,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "700",
    letterSpacing: 1,
  },

  // Separator
  sep: { height: 1, backgroundColor: "#f1f5f9" },

  // Customer row
  customerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 13,
    gap: 11,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#ede9fe",
    alignItems: "center",
    justifyContent: "center",
  },
  customerInfo: { flex: 1, gap: 2 },
  customerName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
    letterSpacing: -0.2,
  },
  customerSvc: { fontSize: 12, color: "#64748b" },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#dcfce7",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#16a34a" },
  liveTxt: { fontSize: 10, fontWeight: "700", color: "#16a34a", letterSpacing: 0.8 },

  // Route card
  routeCard: {
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    gap: 10,
  },
  routeTopLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  routeLabel: { fontSize: 11, color: "#64748b", fontWeight: "500" },

  // Route animation
  routeWrapper: {
    height: 34,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  routeOrigin: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#6366f1",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  routeOriginInner: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: "#6366f1" },
  routeDashRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginHorizontal: 6,
    gap: 3,
  },
  routeDash: {
    flex: 1,
    height: 2.5,
    backgroundColor: "#6366f1",
    borderRadius: 2,
  },
  routeCarWrap: {
    position: "absolute",
    top: "50%",
    left: 8,
    marginTop: -13,
    zIndex: 10,
  },
  routeCarBubble: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#6366f1",
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#6366f1",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.45,
        shadowRadius: 5,
      },
      android: { elevation: 5 },
    }),
  },

  // Action buttons
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  actionOuter: { alignItems: "center", gap: 5 },
  actionCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: { fontSize: 11, color: "#64748b", fontWeight: "600" },

  // Nav CTA
  navBtn: {
    backgroundColor: "#f0f0fe",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1.5,
    borderColor: "#c7d2fe",
  },
  navLeft: { flexDirection: "row", alignItems: "center", gap: 11 },
  navIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#ede9fe",
    alignItems: "center",
    justifyContent: "center",
  },
  navBtnTxt: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4338ca",
    letterSpacing: -0.2,
  },
  navArrowBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#c7d2fe",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default DispatchTravelCard;
