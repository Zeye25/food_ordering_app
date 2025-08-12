import { View, Text, Button } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router, Slot } from 'expo-router'

const SignIn = () => {
  return (
    <View>
      <Text>Sign in</Text>
      <Button title="Sign up" onPress={() => router.push("/sign-up")} />
    </View>
  )
}

export default SignIn