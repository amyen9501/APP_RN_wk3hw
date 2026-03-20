import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function bookListDetail() {
  const { id, title, author, image, starImage, content } = useLocalSearchParams();

  const renderStars = () => {
    if (!starImage) return null;

    const starsArray = starImage.split(',').map(id => Number(id));
    const solidStars = starsArray.filter(id => id === starsArray[0]).length;
    const rating = solidStars.toFixed(1);

    return (
      <View style={styles.starContainer}>
        {starsArray.map((sourceId, index) => (
          <Image key={index} source={sourceId} style={styles.star} />
        ))}
        <Text style={styles.ratingText}>{rating} / 5.0</Text>
      </View>
    );
  };


  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <Image source={image} style={styles.bookImage} />
        <Text style={styles.bookTitle}>{title}</Text>
        <Text style={styles.bookAuthor}>{author}</Text>
        {renderStars()}
        {content && (
          <Text style={styles.contentText}>{content}</Text>
        )}
        <Pressable style={styles.button} onPress={() => Alert.alert('尚未開放購買')}>
          <Text style={styles.buttonText}>Buy Now for $46.99</Text>
        </Pressable>
      </View>
    </ScrollView>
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
    alignItems: "center",
    gap: 5,
    marginTop: 15,
  },
  star: {
    width: 20,
    height: 20,
  },
  contentText: {
    marginTop: 20,
    marginHorizontal: 20,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#6200EE",
    borderRadius: 5,
    width: 240,
    height: 50,
    marginBottom: 30,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 50,

  },
  ratingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    marginLeft: 5,
  },
})