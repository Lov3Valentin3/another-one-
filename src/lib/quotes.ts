export const christmasQuotes = [
  { quote: "Kindness is Christmas magic.", author: "The North Pole" },
  { quote: "Believe in the impossible.", author: "Santa Claus" },
  { quote: "Every act of kindness helps Santa.", author: "Head Elf" },
  { quote: "The best way to spread Christmas cheer is singing loud for all to hear.", author: "Buddy the Elf" },
  { quote: "Christmas isn't just a day, it's a frame of mind.", author: "Miracle on 34th Street" },
  { quote: "The magic of Christmas never ends, it just changes form.", author: "The North Pole" },
  { quote: "Where there is love and kindness, there is Christmas.", author: "Mrs. Claus" },
  { quote: "Every snowflake is a kiss from heaven.", author: "Crystal the Elf" },
  { quote: "The greatest gift you can give is your time.", author: "Santa Claus" },
  { quote: "Christmas is the season of joy, of hope, and of love.", author: "The North Pole" },
  { quote: "A little more kindness, a little less worry — that's the Christmas way.", author: "Joy the Elf" },
  { quote: "The warmth of Christmas comes from the heart, not the hearth.", author: "Ember the Elf" },
  { quote: "Even the smallest light can shine in the darkest night.", author: "Twinkle the Elf" },
  { quote: "Christmas is a day of meaning and traditions, a special day spent in the warm circle of family and friends.", author: "Margaret Thatcher" },
  { quote: "When you stop believing in Santa, you get underwear.", author: "The North Pole" },
  { quote: "Christmas waves a magic wand over this world, and behold, everything is softer and more beautiful.", author: "Norman Vincent Peale" },
  { quote: "Gifts of time and love are surely the basic ingredients of a truly merry Christmas.", author: "Peggy Bracken" },
  { quote: "The best of all gifts around any Christmas tree: the presence of a happy family.", author: "Burton Hillis" },
  { quote: "It's not what's under the tree that matters, it's who's gathered around it.", author: "The North Pole" },
  { quote: "Christmas is not as much about opening our presents as opening our hearts.", author: "Janice Maeditere" },
  { quote: "The elf who helps others finds the most magic in Christmas.", author: "Buddy the Elf" },
  { quote: "Every letter you write to a friend adds a little more magic to the world.", author: "Jingle the Elf" },
  { quote: "If you look for the magic, you'll find it everywhere at Christmas.", author: "Star the Elf" },
  { quote: "The North Pole isn't just a place — it's a feeling in your heart.", author: "Noelle the Elf" },
  { quote: "Being kind is the best way to get on Santa's Nice List.", author: "Santa Claus" },
  { quote: "A friend is the greatest Christmas gift of all.", author: "Holly the Elf" },
  { quote: "The stars shine brightest on Christmas Eve.", author: "Luna the Elf" },
  { quote: "Christmas is the season for kindling the fire of hospitality.", author: "Washington Irving" },
  { quote: "There's no place like the North Pole for the holidays.", author: "Dash the Elf" },
  { quote: "The joy of brightening other lives becomes the magic of Christmas.", author: "W.T. Ellis" },
  { quote: "Every cookie you bake with love makes Santa's journey easier.", author: "Cocoa the Elf" },
];
export function getDailyQuote(): { quote: string; author: string } {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return christmasQuotes[dayOfYear % christmasQuotes.length];
}