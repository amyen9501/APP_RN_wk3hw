import { useRouter } from "expo-router";
import { Pressable } from "react-native";

const router = useRouter();

export default function BookList() {
    return(
        <Pressable onPress={() => router.push({
            pathname:`/list/${BookList.id}`,
            params: {}
        })}>
            
        </Pressable>
    )
}