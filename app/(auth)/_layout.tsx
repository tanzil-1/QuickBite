import { Slot } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

export default function _Layout() {
  return (
    <View>
        <Text>Auth_Layout</Text>
        <Slot />
    </View>
  )
}
