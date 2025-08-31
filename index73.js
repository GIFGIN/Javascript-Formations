// JSON = (Javascript  Object Notion ) data-interchange format
//         Used for exchangi,g data between a srver and a web application
//         JSON files {key: value} OR [value1, value2, value3]
//                                     [{}, {}, {}]

//         JSON.stringify() = converts a JS object to a JSON string.
//         JSON.parse() = converts a JSON string to a JS object

fetch("people73.json")
    .then(response => response.json()) 
    .then(values => values.forEach(value =>console.log(value.name))) 

    .catch(error => console.error(error))











/*
const jsonNames = `["Alchimiste", "Mystique" , "Esprit" , "chimiste"]`;

const jsonPerson = `{"name": "Alchimiste","age" : 30,"isEmployed": true,"hobbies": ["jellyfishing", "karate", "Cooking"]}`;

const JsonPeople = `[{"name": "Alchimiste","age" : 30,"isEmployed": true},
                     {"name": "Mystique","age" : 34,"isEmployed": false},
                     {"name": "Esprit","age" : 50,"isEmployed": true },
                     {"name":"chimiste","age" : 37,"isEmployed": false}]`;



const parsedData = JSON.parse(JsonPeople);

console.log(parsedData);*/