import { StyleSheet, Text, View } from "react-native";



export default function MyBooks() {
  return (
    <View
      style={style.container}>
      <Text>My Books</Text>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});