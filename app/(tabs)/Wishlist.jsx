import { StyleSheet, Text, View } from "react-native";



export default function Wishlist() {
  return (
    <View
      style={style.container}>
      <Text>Wishlist</Text>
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