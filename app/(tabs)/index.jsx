import { Link } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
const book1img = require("../../assets/book1.png");
const book2img = require("../../assets/book2.png");
const book3img = require("../../assets/book3.png");
const book4img = require("../../assets/book4.png");
const book5img = require("../../assets/book5.png");
const book6img = require("../../assets/book6.png");

const booklist = [
  {
    id: 1,
    title: "Fashionopolis",
    author:"Dana Thomas",
    image: book1img,
  },
  {
    id: 2,
    title: "Chanel",
    author:"Patrick Mauriès",
    image: book2img,
  },
  {
    id: 3,
    title: "Calligraphy",
    author:"June & Lucy",
    image: book3img,
  },
  {
    id: 4,
    title: "Yves Saint Laurent",
    author: "Suzy Menkes",
    image: book4img
  },
  {
    id: 5,
    title: "The Book of Signs", 
    author: "Rudolf Koch",
    image: book5img
  },
  {
    id: 6,
    title: "Stitched Up",
    author: "Tansy E. Hoskins",
    image: book6img
  }
]


export default function Index() {
  return (
    <View style={style.container}>
      <Text style={style.title}>Popular Books</Text>  
      <View style={style.booklist}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <Pressable onPress={() => alert("Book 1")}>
            <Image source={book1img} style={style.book}/>
          </Pressable>
          <Pressable onPress={() => alert("Book 2")}>
            <Image source={book2img} style={style.book}/>
          </Pressable>
          <Pressable onPress={() => alert("Book 3")}>
            <Image source={book3img} style={style.book}/>
          </Pressable>    
        </ScrollView>
      </View>
      <Link href="/list/4" style={{marginTop: 20}}>Test</Link>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    marginLeft: 20,
  },
  title:{
    fontSize: 24,
    fontWeight: "bold",
  },
  booklist:{
    flex:1,
  },
  book:{
    width: 160,
    height: 240,
    marginTop: 20,
    marginRight: 20,

  }
});