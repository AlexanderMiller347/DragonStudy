import { Tabs } from "expo-router"
import { useColorScheme } from "react-native"
import { Colors } from "../../constants/Colors"
import { Ionicons } from "@expo/vector-icons"

const _layout = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  return (
    <Tabs 
      screenOptions={{
        tabBarStyle: {
          backgroundColor: theme.navBackground,
          paddingTop: 10,
          height: 90
        },
        tabBarActiveTintColor: theme.iconColorFocused,
        tabBarInactiveTintColor: theme.iconColor,
        headerShown: false
      }}>,
                          
      <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({focused}) => (
        <Ionicons 
          size={24}
          name={focused ? 'person' : 'person-outline'}
          color={focused? theme.iconColorFocused : theme.iconColor}
        />
      ) }} />
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({focused}) => (
        <Ionicons 
          size={24}
          name={focused ? 'home' : 'home-outline'}
          color={focused? theme.iconColorFocused : theme.iconColor}
        />
      ) }} />
      <Tabs.Screen name="lessons" options={{ title: "Lessons", tabBarIcon: ({focused}) => (
        <Ionicons 
          size={24}
          name={focused ? 'book' : 'book-outline'}
          color={focused? theme.iconColorFocused : theme.iconColor}
        />
      ) }} />
    </Tabs>
  )
}

export default _layout