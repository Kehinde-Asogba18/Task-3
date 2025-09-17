let sentence = "JavaScript Can Be Fun But Not Everytime"
let firstSpace = sentence.indexOf(" ")
let firstWord = sentence.substring(0, firstSpace)
console.log(firstWord);

let secondSpace = sentence.indexOf(" ", firstSpace + 1)
let secondWord = sentence.substring(firstSpace +1, secondSpace )
console.log(secondWord);

let thirdSpace = sentence.indexOf(" ", secondSpace + 1)
let thirdWord = sentence.substring(secondSpace +1, thirdSpace )
console.log(thirdWord);

let forthSpace = sentence.indexOf(" ", thirdSpace + 1)
let forthWord = sentence.substring(thirdSpace +1, forthSpace)
console.log(forthWord);

let fifthSpace = sentence.indexOf(" ", forthSpace + 1)
let fifthWord = sentence.substring(forthSpace +1, fifthSpace)
console.log(fifthWord);

let sixthSpace = sentence.indexOf(" ", fifthSpace + 1)
let sixthWord = sentence.substring(fifthSpace +1, sixthSpace )
console.log(sixthWord);

let seventhSpace = sentence.indexOf(" ", sixthSpace + 1)
let seventhWord = sentence.substring(sixthSpace +1, 39)
console.log(seventhWord);