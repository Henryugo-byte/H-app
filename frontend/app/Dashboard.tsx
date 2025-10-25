import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, Button, ScrollView } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";

export default function Dashboard({ navigation }: any) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [heartHistory, setHeartHistory] = useState<number[]>([]);
  const [stepsHistory, setStepsHistory] = useState<number[]>([]);
  const [tempHistory, setTempHistory] = useState<number[]>([]);

  const BACKEND_URL = "http://localhost:5000/api/health";

  useEffect(() => {
    const fetchData = () => {
      fetch(BACKEND_URL)
        .then((res) => res.json())
        .then((json) => {
          setData(json);

          const hr = Number(json.heartRate) || 0;
          const steps = Number(json.steps) || 0;
          const temp = Number(json.temperature) || 0;

          setHeartHistory((prev) => [...prev.slice(-9), hr]);
          setStepsHistory((prev) => [...prev.slice(-9), steps]);
          setTempHistory((prev) => [...prev.slice(-9), temp]);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007BFF" />
        <Text>Loading health data...</Text>
      </View>
    );

  if (!data)
    return (
      <View style={styles.center}>
        <Text>Failed to fetch health data</Text>
      </View>
    );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Health Monitoring</Text>

      {/* ❤️ Heart Rate Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>❤️ Heart Rate</Text>
        <Text style={styles.metric}>{data.heartRate} bpm</Text>
        {data.heartRate > 100 && <Text style={styles.alertRed}>⚠️ High Heart Rate!</Text>}

        {heartHistory.length > 0 && (
          <LineChart
            data={{
              labels: heartHistory.map((_, i) => `${i + 1}`),
              datasets: [{ data: heartHistory }],
            }}
            width={Dimensions.get("window").width - 60}
            height={180}
            chartConfig={chartConfigs.heart}
            bezier
            style={styles.chart}
          />
        )}
      </View>

      {/* 👣 Steps Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>👣 Steps</Text>
        <Text style={styles.metric}>{data.steps}</Text>

        {stepsHistory.length > 0 && (
          <LineChart
            data={{
              labels: stepsHistory.map((_, i) => `${i + 1}`),
              datasets: [{ data: stepsHistory }],
            }}
            width={Dimensions.get("window").width - 60}
            height={180}
            chartConfig={chartConfigs.steps}
            bezier
            style={styles.chart}
          />
        )}
      </View>

      {/* 🌡️ Temperature Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🌡️ Temperature</Text>
        <Text style={styles.metric}>{data.temperature} °C</Text>
        {data.temperature > 37.5 && <Text style={styles.alertOrange}>⚠️ High Temperature!</Text>}

        {tempHistory.length > 0 && (
          <LineChart
            data={{
              labels: tempHistory.map((_, i) => `${i + 1}`),
              datasets: [{ data: tempHistory }],
            }}
            width={Dimensions.get("window").width - 60}
            height={180}
            chartConfig={chartConfigs.temp}
            bezier
            style={styles.chart}
          />
        )}
      </View>

      {/* Navigation Button */}
      <Button title="Go to Profile" onPress={() => navigation.navigate("Profile")} />
    </ScrollView>
  );
}

// Chart configurations
const chartConfigs = {
  heart: {
    backgroundColor: "#e0f7fa",
    backgroundGradientFrom: "#b2ebf2",
    backgroundGradientTo: "#80deea",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  },
  steps: {
    backgroundColor: "#fff3e0",
    backgroundGradientFrom: "#ffe0b2",
    backgroundGradientTo: "#ffcc80",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(255, 140, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0,0,0, ${opacity})`,
  },
  temp: {
    backgroundColor: "#f3e5f5",
    backgroundGradientFrom: "#e1bee7",
    backgroundGradientTo: "#ce93d8",
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(156, 39, 176, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0,0,0, ${opacity})`,
  },
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: "#f0f8ff",
    paddingVertical: 20,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  card: {
    width: Dimensions.get("window").width - 40,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  cardTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  metric: { fontSize: 22, marginBottom: 10 },
  alertRed: { color: "red", fontWeight: "bold", marginBottom: 10 },
  alertOrange: { color: "orange", fontWeight: "bold", marginBottom: 10 },
  chart: { borderRadius: 16 },
});
