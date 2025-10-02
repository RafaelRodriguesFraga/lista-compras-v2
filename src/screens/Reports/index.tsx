import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import * as S from "./styles";
import {
  collectionGroup,
  FirebaseFirestoreTypes,
  getDoc,
  getDocs,
  getFirestore,
  query,
  Timestamp,
  where,
} from "@react-native-firebase/firestore";
import { getApp } from "@react-native-firebase/app";
import auth from "@react-native-firebase/auth";
import { useEffect, useState } from "react";
import { Colors } from "../../shared/colors";
import { BarChart } from "react-native-chart-kit";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";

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

      const productsQuery = query(
        collectionGroup(db, "products"),
        where("userId", "==", user.uid),
        where("createdAt", ">=", sixMonthsAgo)
      );

      const snapshot: FirebaseFirestoreTypes.DocumentData = await getDocs(
        productsQuery
      );

      const monthlyTotals: { [key: string]: number } = {};

      snapshot.docs.forEach((doc: FirebaseFirestoreTypes.DocumentData) => {
        const product = doc.data();

        if (product.createdAt) {
          const createdAt = (product.createdAt as Timestamp).toDate();
          const monthKey = `${createdAt.getFullYear()}-${(
            createdAt.getMonth() + 1
          )
            .toString()
            .padStart(2, "0")}`;

          monthlyTotals[monthKey] =
            (monthlyTotals[monthKey] || 0) + (product.total || 0);
        }
      });

      // Formatar os dados para o gráfico
      const labels: string[] = [];
      const data: number[] = [];
      const monthNames = [
        "Jan",
        "Fev",
        "Mar",
        "Abr",
        "Mai",
        "Jun",
        "Jul",
        "Ago",
        "Set",
        "Out",
        "Nov",
        "Dez",
      ];

      const today = new Date();
      for (let i = 5; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const monthKey = `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}`;
        labels.push(monthNames[date.getMonth()]);
        data.push(monthlyTotals[monthKey] || 0);

        // Só define os dados do gráfico se houver algum valor maior que zero
        if (data.some((value) => value > 0)) {
          setReportData({
            labels,
            datasets: [{ data }],
          });
        }
      }
    } catch (error) {
      console.error("Erro ao buscar dados para o relatório:", error);
    } finally {
      setLoading(false);
    }
  };

  const screenWidth = Dimensions.get("window").width;
  const chartConfig = {
    backgroundColor: Colors.green1,
    backgroundGradientFrom: Colors.green1,
    backgroundGradientTo: Colors.green6,
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <ActivityIndicator
        style={styles.container}
        size="large"
        color={Colors.green3}
      />
    );
  }

  return (
    <S.ScreenContainer>
      {reportData ? (
        <S.ChartContainer>
          <S.ChartTitle>Total Gasto nos últimos 6 meses</S.ChartTitle>
          <BarChart
            data={reportData}
            width={screenWidth - 70}
            height={300}
            yAxisLabel="R$ "
            yLabelsOffset={-1}
            xLabelsOffset={15}
            yAxisSuffix=""
            chartConfig={chartConfig}
            fromZero
            style={{ borderRadius: 16 }}
          />
        </S.ChartContainer>
      ) : (
        <S.EmptyListContainer>
          <Icon name="chart-bar-stacked" size={60} color={Colors.grey2} />
          <S.EmptyListText>
            Não há dados gastos para gerar uma analise. Adicione preços e
            qunatidades aos itens nas suas listas
          </S.EmptyListText>
        </S.EmptyListContainer>
      )}
    </S.ScreenContainer>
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
