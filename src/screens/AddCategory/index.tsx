import { View, Text, StyleSheet } from "react-native";

const AddCategoryScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Add Category Screen</Text>
    </View>
  );
};

export default AddCategoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
