import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <>
      <Tabs>
        <Tabs.Screen
          name="list"
          options={{
            title: "Home",
            headerTitle: "Home",
            headerShown: false,
            tabBarActiveTintColor: "#6200EE",
            tabBarIcon: ({ focused, color }) => <Ionicons name={focused ? "home" : "home-outline"} size={20} color={color} />
          }} />
        <Tabs.Screen
          name="Wishlist"
          options={{
            headerTitle: "Wishlist",
            tabBarActiveTintColor: "#6200EE",
            tabBarIcon: ({ focused, color }) => <Ionicons name={focused ? "bookmarks" : "bookmarks-outline"} size={20} color={color} />
          }} />
        <Tabs.Screen name="My Books"
          options={{
            headerTitle: "My Books",
            tabBarActiveTintColor: "#6200EE",
            tabBarIcon: ({ focused, color }) => <Ionicons name={focused ? "book" : "book-outline"} size={20} color={color} />
          }} />

      </Tabs>
    </>
  );
}