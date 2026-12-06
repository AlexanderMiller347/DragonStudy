import { StyleSheet, Text, TouchableOpacity, View, Pressable } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

// themed components
import ThemedView from "../../components/ThemedView"
import ThemedButton from "../../components/ThemedButton"
import ThemedText from "../../components/ThemedText"
import Spacer from "../../components/Spacer"
import { Colors } from '../../constants/Colors'

const Home = () => {
  const goToPage = async (href) => {
    window.location.href = href
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>DragonStudy</ThemedText>

      <ThemedView style={styles.card}>
        <Text>Foo</Text>
      </ThemedView>

      <ThemedView style={styles.card}>
        <Text>Bar</Text>
      </ThemedView>

      <ThemedView style={styles.card}>
        <Text>Baz</Text>
      </ThemedView>
    </ThemedView>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
  },
  card: {
    margin: 15,
    backgroundColor: '#eee',
    padding: 20,
    borderRadius: 5,
    boxShadow:  '4px 4px rgba(0,0,0,0.1)',
  },
})