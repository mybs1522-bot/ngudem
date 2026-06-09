const fs = require('fs');
const path = require('path');

const firstNames = [
  "Sarah", "Michael", "Emily", "David", "Jessica", "Amanda", "Robert", "Olivia", "James", "Sophia",
  "Daniel", "Chloe", "William", "Mia", "Ethan", "Emma", "John", "Ava", "Christopher", "Isabella",
  "Matthew", "Abigail", "Anthony", "Harper", "Mark", "Evelyn", "Paul", "Madison", "Steven", "Victoria",
  "Andrew", "Sofia", "Kenneth", "Avery", "Joshua", "Charlotte", "Kevin", "Amelia", "Brian", "Ella",
  "George", "Grace", "Edward", "Scarlett", "Ronald", "Aria", "Timothy", "Lily", "Jason", "Aubrey",
  "Jeffrey", "Zoey", "Ryan", "Penelope", "Jacob", "Lillian", "Gary", "Addison", "Nicholas", "Layla",
  "Eric", "Natalie", "Jonathan", "Camila", "Stephen", "Hannah", "Larry", "Brooklyn", "Justin", "Zoe",
  "Scott", "Mila", "Brandon", "Audrey", "Benjamin", "Riley", "Samuel", "Claire", "Gregory", "Nora",
  "Frank", "Eleanor", "Alexander", "Samantha", "Raymond", "Stella", "Patrick", "Leah", "Jack", "Hazel"
];

const initials = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const topics = [
  "color alchemy", "floor planning", "3D rendering with Coohom", "pricing my services", 
  "architectural symbols", "standard furniture dimensions", "wall treatments", "color psychology",
  "design principles", "rhythm and repetition", "focal points", "lighting design", "door treatments",
  "overcoming architectural defects", "building a portfolio", "finding and retaining clients",
  "clearance spaces", "warm vs cool tones", "handling low ceilings", "360° panoramas"
];

const benefits = [
  "saved thousands on my own renovation", "landed my first paying client", "feel confident charging what I'm worth",
  "understand exactly where to place furniture", "can finally create realistic 3D mockups",
  "know how to deal with awkward room sizes", "redesigned my living room beautifully",
  "started my own side hustle", "impress my real estate clients easily", "stop second-guessing my color choices",
  "understand standard architectural drawings", "create professional floor plans", "communicate value to clients effectively"
];

const backgrounds = [
  "DIY homeowner", "real estate agent", "aspiring interior designer", "property flipper", "stay-at-home mom",
  "design enthusiast", "architecture student", "contractor", "furniture store owner", "creative professional"
];

const struggles = [
  "pricing my services", "visualizing the final result", "choosing the right colors", "arranging furniture",
  "understanding clearance space", "knowing how to start a business", "using complex 3D software",
  "fixing awkwardly shaped rooms", "communicating with clients", "finding my design style"
];

const positiveAdjectives = [
  "fantastic", "brilliant", "game-changing", "incredibly clear", "easy to follow", "practical", "valuable",
  "eye-opening", "comprehensive", "well worth it"
];

const dateUnits = ["days", "weeks", "months"];
function getRandomDate() {
  const unit = dateUnits[Math.floor(Math.random() * dateUnits.length)];
  let amount = 1;
  if (unit === "days") amount = Math.floor(Math.random() * 20) + 1;
  else if (unit === "weeks") amount = Math.floor(Math.random() * 3) + 1;
  else if (unit === "months") amount = Math.floor(Math.random() * 11) + 1;
  return `${amount} ${unit} ago`;
}

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const templates = [
  () => `I really loved the section on ${rand(topics)}. It helped me so much—I ${rand(benefits)}.`,
  () => `As a ${rand(backgrounds)}, I found this course ${rand(positiveAdjectives)}. The part about ${rand(topics)} was definitely my favorite.`,
  () => `This course completely changed how I look at ${rand(topics)}. Ohman is ${rand(positiveAdjectives)}!`,
  () => `I was struggling with ${rand(struggles)}, but this course made it so easy. Now I ${rand(benefits)}.`,
  () => `Best investment I made! The Coohom tutorial was ${rand(positiveAdjectives)}. I already ${rand(benefits)}.`,
  () => `Highly recommend! Very ${rand(positiveAdjectives)} content and delivery. ${rand(topics)} was what I needed most.`,
  () => `I've taken a lot of courses but this one actually delivers. The module on ${rand(topics)} is a masterclass.`,
  () => `Ohman Atwani is an excellent instructor. The way he explained ${rand(topics)} finally made sense to me. As a ${rand(backgrounds)}, I am very impressed.`,
  () => `I didn't expect it to be this detailed! The lessons on ${rand(topics)} and ${rand(topics)} gave me the exact skills I needed to ${rand(benefits)}.`,
  () => `If you want to understand ${rand(topics)}, this is it. It is ${rand(positiveAdjectives)} and gets straight to the point without boring academic fluff.`
];

const reviews = [];
for (let i = 0; i < 240; i++) {
  const name = `${rand(firstNames)} ${rand(initials.split(''))}.`;
  const rating = Math.random() < 0.15 ? 4 : 5; // 85% 5 stars, 15% 4 stars
  const date = getRandomDate();
  const text = rand(templates)();
  
  reviews.push({ name, rating, date, text });
}

// Add the original 15 at the front to keep those specifically crafted ones
const origReviews = [
  { name: "Sarah Jenkins", rating: 5, date: "3 weeks ago", text: "I was super skeptical because I've taken other design courses that were just fluff. But Ohman actually breaks down the Coohom 3D rendering part so well! I literally used this to plan my own living room renovation and saved thousands." },
  { name: "Michael T.", rating: 5, date: "1 month ago", text: "The module on pricing your services was a game-changer. I always struggled with how much to charge clients for 3D renderings and consultations. Landed my first paying client last week and used the exact pricing structure taught here." },
  { name: "Emily R.", rating: 4, date: "2 months ago", text: "Very detailed and practical. The only reason I gave 4 stars instead of 5 is that I wish there were more examples on small apartment spaces, but the color alchemy section is brilliant." },
  { name: "David Chen", rating: 5, date: "2 months ago", text: "Ohman Atwani is a fantastic instructor. He doesn't just read off slides; he actually shows you the software. The section on architectural flaws helped me figure out what to do with an awkwardly low ceiling in my basement project." },
  { name: "Jessica M.", rating: 5, date: "3 months ago", text: "I'm a real estate agent and I took this course to help my clients visualize staging. The 3D panoramas feature is mind-blowing. My clients are so impressed when I show them what the house *could* look like." },
  { name: "Amanda L.", rating: 5, date: "4 months ago", text: "Finally! A course that explains standard furniture dimensions and clearance spaces clearly. No more guessing if a sofa will fit or if there's enough room to walk around the kitchen island." },
  { name: "Robert K.", rating: 5, date: "5 months ago", text: "Worth every penny. The Coohom tutorial alone is worth the price of admission. It's so much easier than AutoCAD or SketchUp for quick interior mockups." },
  { name: "Olivia P.", rating: 5, date: "6 months ago", text: "I loved the step-by-step approach. It really does take you from absolute basics to feeling like you can actually charge for this. The community resources are great too." },
  { name: "James W.", rating: 4, date: "6 months ago", text: "Great content, well-paced. The audio quality in a couple of the early videos was a bit echoey, but the information was solid. Highly recommend for beginners." },
  { name: "Sophia H.", rating: 5, date: "7 months ago", text: "The color psychology lesson blew my mind. I completely repainted my home office based on what I learned, and it honestly feels like a completely different, much more productive space." },
  { name: "Daniel F.", rating: 5, date: "8 months ago", text: "I've always had an 'eye' for design but lacked the technical skills. This bridged the gap for me perfectly. I now understand *why* certain things look good together." },
  { name: "Chloe B.", rating: 5, date: "8 months ago", text: "Ohman's teaching style is so reassuring and clear. I thought 3D rendering would be way too technical for me, but he made it seem like playing a video game. So fun!" },
  { name: "William S.", rating: 5, date: "9 months ago", text: "If you want to start a side hustle in interior design, this is the blueprint. It doesn't waste time on overly academic theory, just what you need to know to make money." },
  { name: "Mia D.", rating: 5, date: "9 months ago", text: "I bought this for a DIY home project and ended up deciding to make a career out of it. The section on building a portfolio is exactly what I needed to get started." },
  { name: "Ethan G.", rating: 4, date: "10 months ago", text: "Solid course. It covers a lot of ground quickly. I had to pause and re-watch the floor planning sections a few times to grasp the architectural symbols, but it's very comprehensive." },
];

const allReviews = origReviews.concat(reviews);

fs.writeFileSync(path.join(__dirname, 'src', 'data', 'reviews.json'), JSON.stringify(allReviews, null, 2));
console.log('Successfully generated ' + allReviews.length + ' reviews.');
