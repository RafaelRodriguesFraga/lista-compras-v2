import { View, Text, StyleSheet } from "react-native";

const ListsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Lists Screen</Text>
    </View>
  );
};

export default ListsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
