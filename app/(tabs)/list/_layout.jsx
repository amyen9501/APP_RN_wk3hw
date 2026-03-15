import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { Pressable } from 'react-native';

export default function ListStackLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index" options={{
                    headerShown: true,
                    headerShadowVisible: false,
                    title: ' ',
                    headerRight: () => (
                        <Pressable onPress={() => alert('Search button pressed')}>
                            <Ionicons name="search-outline" size={25} color="#000" style={{marginTop:30,marginRight:5  }} />
                        </Pressable>)
                }}
            />
            <Stack.Screen
                name="[id]" options={{
                    headerShown: true,
                    headerShadowVisible: false,
                    title: ' '
                }}
            />

        </Stack>
    );
}