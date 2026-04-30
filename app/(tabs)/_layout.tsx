import {Redirect , Slot } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export default function _Layout() {
  const isAuthenticated = false;

  if(! isAuthenticated) return <Redirect href ="/(auth)/sign_in" />
  
  return <Slot/>
}
