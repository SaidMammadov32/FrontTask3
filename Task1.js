const persons = [
  {
    id: 1,
    firstname: "Dan",
    lastname: "Tiger",
    image: "url",
    birthday: "03.18.1990",
    gender: "male",
    hobbie: ["Football", "Reading"],
    nationality: "switzerland",
    friends: [325330, 325334],
    residence: 10041
  },
  {
    id: 2,
    firstname: "Fan",
    lastname: "Tiger",
    image: "url",
    birthday: "03.18.2005",
    gender: "male",
    hobbie: ["Football", "Reading"],
    nationality: "switzerland",
    friends: [325330, 325334],
    residence: 10041
  },
  {
    id: 3,
    firstname: "Frank",
    lastname: "Lion",
    image: "url",
    birthday: "10.05.1991",
    gender: "male",
    hobbie: ["walking", "basketball"],
    nationality: "syria",
    friends: ["", "", ""],
    residence: 10041
  },
  {
    id: 4,
    firstname: "Bilal",
    lastname: "Zakki",
    image: "url",
    birthday: "08.19.1999",
    gender: "female",
    hobbie: ["swimming", "walking"],
    nationality: "canda",
    friends: [325330, 325326],
    residence: 10012
  },
  {
    id: 10,
    firstname: "Omar",
    lastname: "Khaled",
    image: "url",
    birthday: "01.11.2001",
    gender: "male",
    hobbie: ["basketball", "swimming"],
    nationality: "jordan",
    friends: [],
    residence: 10041
  },
  {
    id: 11,
    firstname: "Maria",
    lastname: "Costa",
    image: "url",
    birthday: "02.24.1992",
    gender: "female",
    hobbie: ["traveling", "reading"],
    nationality: "portugal",
    friends: [325333],
    residence: 10025
  },
  {
    id: 12,
    firstname: "Eren",
    lastname: "Demir",
    image: "url",
    birthday: "05.10.1997",
    gender: "male",
    hobbie: ["gym", "movies"],
    nationality: "turkey",
    friends: [],
    residence: 10041
  },
  {
    id: 13,
    firstname: "Nora",
    lastname: "Schmidt",
    image: "url",
    birthday: "11.03.1989",
    gender: "female",
    hobbie: ["painting", "hiking"],
    nationality: "austria",
    friends: [325326, 325334],
    residence: 10010
  },
  {
    id: 14,
    firstname: "Hakim",
    lastname: "Rahman",
    image: "url",
    birthday: "03.03.1994",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10014
  }
]

function getById(id) {
  return persons.find(person => person.id === id);
}

function FilterGender(gender) {
  return persons.filter(person => person.gender === gender);
};



console.log(getById(3));
console.log("-------------------------------------")
console.log(FilterGender("male"));


const NewPerson = {
  id: 15,
    firstname: "Said",
    lastname: "Mammadov",
    image: "url",
    birthday: "26.01.2006",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "Azerbaijan",
    friends: [],
    residence: 10015
}

persons.push(NewPerson);
console.log(persons);

const NewPerson2 = {
  id: 16,
    firstname: "Sd",
    lastname: "Md",
    image: "url",
    birthday: "03.03.1990",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10016
}

console.log("-------------------------------------")
persons.unshift(NewPerson2);
console.log(persons);



const AddElement = [
  { id: 32 ,firstname: "adam1", lastname: "soyad1"}, 
  { id: 33 ,firstname: "adam2", lastname: "soyad2"}, 
  { id: 34 , firstname: "adam3", lastname: "soyad3"}
];

persons.splice(5, 3 , ...AddElement);
