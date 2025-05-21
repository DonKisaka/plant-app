import AntDesign from '@expo/vector-icons/AntDesign';
import { Link, Stack } from "expo-router";
import { Pressable } from "react-native";

const _layout = () => {
 return (
    <Stack>
        <Stack.Screen 
          name="index"
          options={{
            title: "Home",
            headerRight: () => (
                <Link href="/new" asChild>
                  <Pressable hitSlop={20}>
                    <AntDesign name="plus" size={24} color="#29b365" />
                  </Pressable>
                </Link>
              )     
          }}
        />
        <Stack.Screen 
          name="plants/[plantId]"
          options={{
            title: "",
            headerBackVisible: false,
            headerTintColor: "black"
          }}
        />
    </Stack>
 )
}

export default _layout;