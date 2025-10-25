import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";

export default function Profile({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 User Profile</Text>
      <Text style={styles.text}>Name: Henry Onuoha</Text>
      <Text style={styles.text}>Age: 32</Text>
      <Text style={styles.text}>Goal: Maintain healthy heart rate</Text>
            <Button
        title="Back to Dashboard"
        onPress={() => navigation.navigate("Dashboard")}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f8f9fa" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  text: { fontSize: 18, marginBottom: 8 },
});
