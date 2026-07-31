import React, { useEffect, useRef, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Animated,
  PanResponder,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";

import { FRONT_SOP, REAR_SOP } from "@/src/constants/sopData";
import { TrainingContext } from "@/src/contexts/TrainingContext";
import { useRouter } from "expo-router";

const shuffle = (arr: any[]) => [...arr].sort(() => Math.random() - 0.5);

export default function GameScreen() {
  const { setResult, saveResultDirect, startTimer, stopTimer } =
    useContext(TrainingContext);

  /* ===================== STATE ===================== */

  const [phase, setPhase] = useState<"front" | "rear">("front");
  const [gameState, setGameState] = useState<"text" | "image" | "completed">(
    "text",
  );
  const router = useRouter();

  const [availableSteps, setAvailableSteps] = useState<any[]>([]);
  const [textSequence, setTextSequence] = useState<(any | null)[]>([]);
  const [imageSequence, setImageSequence] = useState<(any | null)[]>([]);

  const [dragItem, setDragItem] = useState<any>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const pan = useRef(new Animated.ValueXY()).current;
  const dropZones = useRef<any[]>([]);

  /* ===================== LOAD ===================== */

  useEffect(() => {
    const data = phase === "front" ? FRONT_SOP : REAR_SOP;

    setAvailableSteps(shuffle(data));
    setTextSequence(new Array(data.length).fill(null));
    setImageSequence(new Array(data.length).fill(null));
    setGameState("text");

    if (phase === "front") {
      startTimer(); // start once
    }
  }, [phase]);

  /* ===================== DROP ===================== */

  const handleDrop = (item: any, index: number) => {
    const sequence = gameState === "text" ? textSequence : imageSequence;
    const setSequence =
      gameState === "text" ? setTextSequence : setImageSequence;

    const updated = [...sequence];

    const existingIndex = updated.findIndex((s) => s?.id === item.id);
    if (existingIndex !== -1) updated[existingIndex] = null;

    if (updated[index]) {
      const temp = updated[index];
      updated[index] = item;
      if (existingIndex !== -1) updated[existingIndex] = temp;
    } else {
      updated[index] = item;
    }

    setSequence(updated);
  };

  /* ===================== VALIDATION ===================== */

  const validate = () => {
    const sequence = gameState === "text" ? textSequence : imageSequence;

    for (let i = 0; i < sequence.length; i++) {
      if (!sequence[i] || sequence[i].order !== i) {
        return false;
      }
    }
    return true;
  };

  /* ===================== RESULT ===================== */

  const calculateAndSaveResult = async () => {
    const total = FRONT_SOP.length + REAR_SOP.length;

    // (simple: assume correct if user passed both phases)
    const correct = total;

    const timeTaken = stopTimer();
    const accuracy = Math.round((correct / total) * 100);

    setResult({
      score: correct,
      total,
      accuracy,
      timeTaken,
    });

    await saveResult();
  };

  /* ===================== SUBMIT ===================== */

  const onSubmit = async () => {
    if (!validate()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    if (gameState === "text") {
      setAvailableSteps(shuffle([...textSequence.filter(Boolean)]));
      setImageSequence(new Array(textSequence.length).fill(null));
      setGameState("image");
      return;
    }

    if (gameState === "image") {
      if (phase === "front") {
        setPhase("rear");
        return;
      }

      if (phase === "rear") {
        const total = FRONT_SOP.length + REAR_SOP.length;
        const correct = total;

        const timeTaken = stopTimer();
        const accuracy = Math.round((correct / total) * 100);

        const finalResult = {
          score: correct,
          total,
          accuracy,
          timeTaken,
        };

        setResult(finalResult);

        // 🔥 PASS DIRECT DATA (no race condition)
        await saveResultDirect(finalResult);

        router.replace("/result"); // ✅ IMPORTANT
      }
    }
  };

  /* ===================== DRAG FIX ===================== */

  const createResponder = (item: any) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,

      onMoveShouldSetPanResponder: (_, g) => {
        return Math.abs(g.dx) > 10 || Math.abs(g.dy) > 10;
      },

      onPanResponderGrant: (_, g) => {
        setDragItem(item);
        setDragStart({ x: g.x0, y: g.y0 });
        pan.setValue({ x: 0, y: 0 });
      },

      onPanResponderMove: (_, g) => {
        pan.setValue({
          x: g.moveX - dragStart.x,
          y: g.moveY - dragStart.y,
        });
      },

      onPanResponderRelease: (_, g) => {
        let dropped = false;

        dropZones.current.forEach((zone, i) => {
          if (
            g.moveX > zone.x &&
            g.moveX < zone.x + zone.w &&
            g.moveY > zone.y &&
            g.moveY < zone.y + zone.h
          ) {
            handleDrop(item, i);
            dropped = true;
          }
        });

        if (!dropped) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }

        setDragItem(null);
      },
    });

  /* ===================== LEFT ===================== */

  const renderItem = ({ item }: any) => {
    const sequence = gameState === "text" ? textSequence : imageSequence;
    const used = sequence.some((s) => s?.id === item.id);
    if (used) return null;

    const responder = createResponder(item);

    return (
      <Animated.View {...responder.panHandlers} style={styles.card}>
        {gameState === "text" ? (
          <Text style={styles.cardText}>{item.title}</Text>
        ) : (
          <Image source={item.image} style={styles.dragImage} />
        )}
      </Animated.View>
    );
  };

  /* ===================== COMPLETED ===================== */

  if (gameState === "completed") {
    const finalData = [...FRONT_SOP, ...REAR_SOP];

    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Final SOP</Text>

        <FlatList
          data={finalData}
          keyExtractor={(i) => i.id}
          renderItem={({ item, index }) => (
            <View style={styles.imageBox}>
              <Text style={styles.stepTitle}>
                {index + 1}. {item.title}
              </Text>
              <Image source={item.image} style={styles.image} />
            </View>
          )}
        />
      </SafeAreaView>
    );
  }

  /* ===================== MAIN ===================== */

  const sequence = gameState === "text" ? textSequence : imageSequence;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>
        {phase.toUpperCase()} -{" "}
        {gameState === "text" ? "Arrange Steps" : "Arrange Images"}
      </Text>

      <View style={styles.row}>
        {/* LEFT */}
        <View style={styles.left}>
          <FlatList
            data={availableSteps}
            renderItem={renderItem}
            keyExtractor={(i) => i.id}
            scrollEnabled={!dragItem}
            contentContainerStyle={{ paddingBottom: 120 }}
          />
        </View>

        {/* RIGHT */}
        <View style={styles.right}>
          <FlatList
            data={sequence}
            keyExtractor={(_, i) => i.toString()}
            scrollEnabled={!dragItem}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item, index }) => (
              <View
                style={styles.slot}
                ref={(ref) => {
                  if (ref) {
                    ref.measureInWindow((x, y, w, h) => {
                      dropZones.current[index] = { x, y, w, h };
                    });
                  }
                }}
              >
                {item ? (
                  gameState === "text" ? (
                    <Text style={styles.slotText}>{item.title}</Text>
                  ) : (
                    <Image source={item.image} style={styles.slotImage} />
                  )
                ) : (
                  <Text style={styles.placeholder}>Drop</Text>
                )}
              </View>
            )}
          />
        </View>
      </View>

      {/* SUBMIT */}
      <TouchableOpacity style={styles.button} onPress={onSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>

      {/* DRAG FLOAT */}
      {dragItem && (
        <Animated.View
          style={[
            styles.dragBox,
            {
              top: dragStart.y - 30,
              left: dragStart.x - 80,
              transform: [{ translateX: pan.x }, { translateY: pan.y }],
            },
          ]}
        >
          {gameState === "text" ? (
            <Text style={styles.dragText}>{dragItem.title}</Text>
          ) : (
            <Image source={dragItem.image} style={styles.dragImage} />
          )}
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F2027" },

  header: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    margin: 10,
    fontWeight: "700",
  },

  row: { flex: 1, flexDirection: "row" },

  left: { flex: 1, padding: 10 },
  right: { flex: 1, padding: 10 },

  card: {
    width: "80%",
    backgroundColor: "#1a374d",
    padding: 10,
    marginVertical: 6,
    borderRadius: 8,
    alignItems: "center",
  },

  cardText: { color: "#fff", textAlign: "center" },

  dragImage: { width: 80, height: 80, resizeMode: "contain" },

  slot: {
    height: 80,
    borderWidth: 2,
    borderColor: "#1e90ff",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 6,
    borderRadius: 6,
  },

  slotText: { color: "#fff" },
  slotImage: { width: 80, height: 80 },

  placeholder: { color: "#555" },

  button: {
    backgroundColor: "#1e90ff",
    padding: 14,
    margin: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },

  dragBox: {
    position: "absolute",
    backgroundColor: "#1e90ff",
    padding: 10,
    borderRadius: 8,
  },

  dragText: { color: "#fff" },

  imageBox: { margin: 10 },
  stepTitle: { color: "#fff", marginBottom: 5 },
  image: { width: "100%", height: 300, resizeMode: "contain" },
});
