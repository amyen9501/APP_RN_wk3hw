import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function bookListDetail() {
    const { id,title,author,image} = useLocalSearchParams();
  return (
    <View>
      <Text>book{id}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})