import { View, Text } from 'react-native'
import React from 'react'
import { Redirect, Slot } from 'expo-router'

export default function _Layout() {
  const isAuthenicated = false;

  if(!isAuthenicated) return <Redirect href="/sign-in" />
  return <Slot />
}