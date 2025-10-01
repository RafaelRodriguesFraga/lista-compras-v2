import { View, Text, StyleSheet } from "react-native";
import * as S from "./styles";
import { getFirestore } from "@react-native-firebase/firestore";
import { getApp } from "@react-native-firebase/app";
import auth from "@react-native-firebase/auth";
import { useState } from "react";

const app = getApp();
const db = getFirestore(app);

type ReportData = {
  labels: string[];
  datasets: [{ data: number[] }];
};

const Report = () => {
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState<ReportData | null>(null);

  const fetchData = async () => {
    const user = auth().currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

      


    } catch (error) {}
  };

  return (
    <View style={styles.container}>
      <Text>Report</Text>
    </View>
  );
};

export default Report;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
