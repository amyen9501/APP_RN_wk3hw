import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
const book1img = require("../../../assets/book1.png");
const book2img = require("../../../assets/book2.png");
const book3img = require("../../../assets/book3.png");
const book4img = require("../../../assets/book4.png");
const book5img = require("../../../assets/book5.png");
const book6img = require("../../../assets/book6.png");
const star = require("../../../assets/star.png");
const star_empty = require("../../../assets/star_empty.png");

const booklist = [
  {
    id: 1,
    title: "Fashionopolis",
    author: "Dana Thomas",
    image: book1img,
  },
  {
    id: 2,
    title: "Chanel",
    author: "Patrick Mauriès",
    image: book2img,
  },
  {
    id: 3,
    title: "Calligraphy",
    author: "June & Lucy",
    image: book3img,
  },
  {
    id: 4,
    title: "Yves Saint Laurent",
    author: "Suzy Menkes",
    image: book4img,
    starImage: [star, star, star, star, star_empty],
    content:"A spectacular visual journey through 40 years of haute couture from one of the best-known and most trend-setting brands in fashion."
  },
  {
    id: 5,
    title: "The Book of Signs",
    author: "Rudolf Koch",
    image: book5img,
    starImage: [star, star, star, star_empty, star_empty]
  },
  {
    id: 6,
    title: "Stitched Up",
    author: "Tansy E. Hoskins",
    image: book6img,
    starImage: [star, star, star, star_empty, star_empty]
  }
]


export default function Index() {
  const router = useRouter();
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
    <View style={style.container}>
      <Text style={style.title}>Popular Books</Text>
      <View style={style.booklist}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          {booklist.slice(0, 3).map((book) => (
            <Pressable key={book.id} onPress={() => router.push({
              pathname: `/(tabs)/list/${book.id}`,
              params: { title: book.title, author: book.author, image: book.image }
            })}>
              <Image source={book.image} style={style.book} />
              <Text style={style.bookTitle}>{book.title}</Text>
              <Text style={style.bookAuthor}>{book.author}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Text style={style.title}>Newest</Text>
      <View style={style.booklist}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          {booklist.slice(3, 6).map((book) => (
            <Pressable key={book.id} onPress={() => router.push({
              pathname:`/(tabs)/list/${book.id}`,
              params:{ title:book.title, author: book.author, image: book.image, starImage: book.starImage ? book.starImage.join(',') : null ,content: book.content}
            })}>
              <Image source={book.image} style={style.book} />
              <View style={style.starContainer}>
                {book.starImage.map((starImage, index) => (
                  <Image key={index} source={starImage} style={style.star} />
                ))}
              </View>
              <Text style={style.bookTitle}>{book.title}</Text>
              <Text style={style.bookAuthor}>{book.author}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingLeft: 20,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
  bookAuthor: {
    fontSize: 14,
    color: "gray",
  },
  booklist: {
    marginBottom: 20,
  },
  book: {
    width: 160,
    height: 240,
    marginTop: 20,
    marginRight: 20,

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
});