const book1img = require("../../assets/book1.png");
const book2img = require("../../assets/book2.png");
const book3img = require("../../assets/book3.png");
const book4img = require("../../assets/book4.png");
const book5img = require("../../assets/book5.png");
const book6img = require("../../assets/book6.png");
const star = require("../../assets/star.png");
const star_empty = require("../../assets/star_empty.png");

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
    starImage: [star, star, star, star, star_empty]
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
