const singers = [
  {
    id: 1,
    name: "אודיה",
    gender: "female",
    year: 2001,
    descripsion: `אודיה אזולאי נולדה וגדלה בבת ים בבית דתי ולמדה בבית ספר דתי. בגיל 11 התרחקה מהדת ועברה לבית ספר חילוני. לאחר מכן החלה להתקרב שוב אל הדת. היא התגייסה לצה"ל באוקטובר 2019.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Odeya.jpg/250px-Odeya.jpg"
  },
  {
    id: 2,
    name: "יסמין מועלם",
    gender: "female",
    year: 1995,
    descripsion: `יסמין מועלם נולדה בירושלים ולמדה בבית הספר לאמנויות תלמה ילין במגמת אמנות פלסטית. היא למדה מוזיקה בארצות הברית ובבריטניה ולאחר מכן בברימון.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Jasmin_Moallem.jpg/500px-Jasmin_Moallem.jpg"
  },
  {
    id: 3,
    name: "נועה קורל",
    gender: "female",
    year: 2001,
    descripsion: `נועה קורל נולדה וגדלה ברעננה. בגיל 10 התמודדה בתוכנית בית ספר למוזיקה, ובגיל 13 הופיעה בקמפיין לחברת הטיפוח Careline.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/1_Noa_Kirel.jpg/250px-1_Noa_Kirel.jpg"
  },
  {
    id: 4,
    name: "עדן בן זקן",
    gender: "female",
    year: 1994,
    descripsion: `עדן בן זקן היא זמרת-יוצרת, מלחינה ושחקנית ישראלית. התפרסמה בעקבות השתתפותה בתוכנית אקס פקטור ישראל, בה הגיעה למקום השני.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Eden_Ben_Zaken_3.jpg/500px-Eden_Ben_Zaken_3.jpg"
  },
  {
    id: 5,
    name: "עומר אדם",
    gender: "male",
    year: 1993,
    descripsion: `עומר אדם נולד בקרוליינה הצפונית שבארצות הברית וחזר עם משפחתו לישראל בגיל שלוש. הוא זמר פופ ומזרחית ישראלי.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/%D7%A2%D7%95%D7%9E%D7%A8_%D7%90%D7%93%D7%9D_%D7%A6%D7%99%D7%9C%D7%95%D7%9D_%D7%A9%D7%99_%D7%A4%D7%A8%D7%A0%D7%A7%D7%95.jpg/330px-%D7%A2%D7%95%D7%9E%D7%A8_%D7%90%D7%93%D7%9D_%D7%A6%D7%99%D7%9C%D7%95%D7%9D_%D7%A9%D7%99_%D7%A4%D7%A8%D7%A0%D7%A7%D7%95.jpg"
  },
  {
    id: 6,
    name: "אושר כהן",
    gender: "male",
    year: 1998,
    descripsion: `אושר כהן נולד וגדל בקריית ביאליק. בגיל חמש למד לנגן בקונסרבטוריון של קריית ביאליק, והחל להופיע כקלידן מלווה בגיל 11.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/%D7%90%D7%95%D7%A9%D7%A8_%D7%9B%D7%94%D7%9F.jpg/500px-%D7%90%D7%95%D7%A9%D7%A8_%D7%9B%D7%94%D7%9F.jpg"
  },
  {
    id: 7,
    name: "סטטיק",
    gender: "male",
    year: 1990,
    descripsion: `לירז רוסו, המוכר בשם סטטיק, הוא זמר פופ וראפר ישראלי. היה חבר בצמד סטטיק ובן-אל והוציא איתם להיטים מצליחים.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/1_Static.jpg/250px-1_Static.jpg"
  },
  {
    id: 8,
    name: "עדן חסון",
    gender: "male",
    year: 1994,
    descripsion: `עדן חסון נולד וגדל בפרדס חנה. הוא זמר-יוצר, פזמונאי, מלחין ומפיק מוזיקלי ישראלי. זכה בפרס אקו"ם לשיר השנה על סינגל הבכורה שלו.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Eden_hason.jpg/250px-Eden_hason.jpg"
  }
];

function createcard(singer){
  const card= document.createElement("article");
  card.className="gbox";
  
  const name= document.createElement("h2");
  name.textContent=singer.name;
  const info= document.createElement("p");
  info.textContent=("מין: " + (singer.gender==="female"? "זמרת" : "זמר")+" | ")+ "\n" + " שנת לידה: " + singer.year;
  

  const details= document.createElement("p");
  details.textContent=singer.descripsion;
  const image= document.createElement("img");
  image.src=singer.pic;
  image.alt=singer.name;
  image.width=200;
  image.height=200;

  card.append(name, info, details, image);
  return card;
} 

function displaySingers(singrsList){
  const grid=document.getElementById("gridsingers");
  grid.innerHTML="";
  singrsList.forEach(function (singer) {
    grid.appendChild(createcard(singer));
  });
} 
displaySingers(singers);

document.getElementById("btnAll").addEventListener("click", () => {
  displaySingers(singers);
});

document.getElementById("btn2").addEventListener("click", () => {
  displaySingers(singers.filter((singer) => singer.gender === "female"));
});

document.getElementById("btn1").addEventListener("click", () => {
  displaySingers(singers.filter((singer) => singer.gender === "male"));
});

document.getElementById("btnUnder30").addEventListener("click", () => {
  const currentYear = new Date().getFullYear();
  displaySingers(singers.filter((singer) => currentYear - singer.year < 30));
});

document.getElementById("btnMaleOver30").addEventListener("click", () => {
  const currentYear = new Date().getFullYear();
  displaySingers(singers.filter(
    (singer) => singer.gender === "male" && currentYear - singer.year > 30
  ));
});

document.getElementById("btnFemaleOver28").addEventListener("click", () => {
  const currentYear = new Date().getFullYear();
  displaySingers(singers.filter(
    (singer) => singer.gender === "female" && currentYear - singer.year > 28
  ));
});
