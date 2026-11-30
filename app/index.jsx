import { StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const Home = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DragonStudy</Text>

      <View style={styles.card}>
        <Link href="/lessons">Lessons</Link>
      </View>

      <View style={styles.card}>
        <Link href="/profile">Profile</Link>
      </View>

      <View style={styles.card}>
        <Link href="/questions">Time Trials</Link>
      </View>

      <View style={styles.card}>
        <Link href="/questions">Settings</Link>
      </View>
    </View>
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
    fontSize: 18,
  },
  card: {
    margin: 15,
    backgroundColor: '#eee',
    padding: 20,
    borderRadius: 5,
    boxShadow:  '4px 4px rgba(0,0,0,0.1)',
  },
})