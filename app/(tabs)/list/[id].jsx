import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function bookListDetail() {
  const { id, title, author, image, starImage } = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Image source={image} style={styles.bookImage} />
      <Text style={styles.bookTitle}>{title}</Text>
      <Text style={styles.bookAuthor}>{author}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  bookImage: {
    marginTop: 20,
    width: 240,
    height: 360,
    marginBottom: 20,
  },
  bookTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  bookAuthor: {
    fontSize: 18,
    color: "gray",
  }, 
  starContainer: {
    flexDirection: "row",
    gap: 5,
    marginTop: 15,
  },
  star:{
    width: 20,
    height: 20,
  }
})