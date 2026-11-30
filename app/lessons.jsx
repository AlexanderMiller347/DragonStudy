import { StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const Lessons = () => {
  return (
    <View style={styles.container}>
      <Text>Lessons</Text>
      <Link href="/">Home</Link>
    </View>
  )
}

export default Lessons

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