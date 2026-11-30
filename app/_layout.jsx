import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link, Stack } from 'expo-router'

const _layout = () => {
  return (
    <View style={{flex:1}}>
        <Stack>
            <Stack.Screen name="index" options={{title:"Home", headerTitleAlign: 'center'}}/>
            <Stack.Screen name="profile" options={{title:"Profile", headerTitleAlign: 'center'}}/>
            <Stack.Screen name="lessons" options={{title:"Lessons", headerTitleAlign: 'center'}}/>
            <Stack.Screen name="questions" options={{title:"Time Trials", headerTitleAlign: 'center', headerShown: false}}/>
        </Stack>
    </View>
  )
}

export default _layout

const styles = StyleSheet.create({})