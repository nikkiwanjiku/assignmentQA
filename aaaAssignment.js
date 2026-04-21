function greet (name){
return name || "Guest";
}
test('returns Guest when name is empty ',() => {
// Arrange 
const name = "";
// Act
const result = greet (name);
//Assert 
expect (result).toBe( guest );
});


function toggle(value) {
return !value;
}

test('toggles boolean value', () => {
// Arrange
const input = "hi";
// Act
const result = _toggle(input);
// Assert
expect(result).toBe(true);
});


function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [1,2,3]
// Act
const result = addItem(arr, 4) ;
// Assert
expect(result).toEqual([1,2,3,4]);
});


function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = ["desk","chair","ruler","pen" ];
// Act
const result = removeItem(arr, "ruler");
// Assert
expect(result).toEqual(["desk","chair","pen"]);
});


function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = "pass1234";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe (true);
});


function isValidPassword(password) {
return password.length >= 4;
}
test('returns false for password with more than 4 characters', () => {
    // Arrange
  const password = 'nikki'; 
  // Act
  const result = isValidPassword(password); 
  // Assert
  expect(result).toBe(true);
});

function isValidPassword(password) {
return password.length >= 6;
}
ttest('returns false for password with less than 6 characters', () => {
    // Arrange
  const password = 'nikki'; 
   // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(false);
});


function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for a very long password', () => {
    // Arrange
  const password = 'nikkiisastudentinakirachix'; 
  // Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(true);
});




function isValidPassword(password) {
return password.length =  8;
}
test('returns true for password with 8 characters', () => {
  const password = 'nikki123'; 
  expect(result).toBe(true);
});



function isValidPassword(password) {
return password.length = 6;
}
test('returns true for password with exactly 6 characters', () => {
    // Arrange
  const password = 'abcdef'; 
  // Act
  const result = isValidPassword(password);
// Assert
  expect(result).toBe(true);
});

function isValidPassword(password) {
return password.length >= 6;
}
test('returns false for empty password', () => {
    //Arrange
  const password = ''; 
  //Act
  const result = isValidPassword(password);
  // Assert
  expect(result).toBe(false);
});


function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns true if the sentence contains the word', () => {
//Arrange
  const sentence = 'Nikki is a sharp student';
  //Act
  const word = 'sharp'; 
  //Assert
  expect(result).toBe(true);
});


function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns false if the sentence contains the word', () => {
    //Arrange
  const sentence = 'Nikki is a student';
  //Act
  const word = 'sharp';
  //Assert
  expect(result).toBe(false);
});

test('is case sensitive', () => {
  // Arrange
  const sentence = "Nikki Wanjiku";
  const word = "nikki"; // Lowercase 'h'

  // Act
  const result = containsWord(sentence, word);

  // Assert
  expect(result).toBe(false);
});


test('is case sensitive', () => {
  // Arrange
  const sentence = "Nikki Wanjiku";
  const word = "NIKKI"; // Uppercase 'h'

  // Act
  const result = containsWord(sentence, word);

  // Assert
  expect(result).toBe(false);
});


test('returns true when searching for an empty string', () => {
  // Arrange
  const sentence = "Any sentence";
  const word = "";

  // Act
  const result = containsWord(sentence, word);

  // Assert
  expect(result).toBe(true); 
});


function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds a number to an array of numbers', () => {
  // Arrange
  const arr = ["NIKKI","WANJIKU" ];
  const itemToAdd = "GATHOGO";

  // Act
  const result = addItem(arr, itemToAdd);

  // Assert
  expect(result).toEqual(["NIKKI","WANJIKU","GATHOGO"  ]);
});




function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds a string to an empty array', () => {
  // Arrange
  const arr = [];
  const itemToAdd = "NIKKI";

  // Act
  const result = addItem(arr, itemToAdd);

  // Assert
  expect(result).toEqual(["NIKKI"]);

});




function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds a duplicate item to the array', () => {
  // Arrange
  const arr = ["NIKKI"];
  const itemToAdd = "NIKKI";

  // Act
  const result = addItem(arr, itemToAdd);

  // Assert
  expect(result).toEqual(["NIKKI", "NIKKI"]);
});


function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds a null value to the array', () => {
  // Arrange
  const arr = ["NIKKI","MARY"];
  const itemToAdd = null;

  // Act
  const result = addItem(arr, itemToAdd);

  // Assert
  expect(result).toEqual(["NIKKI","MARY", null]);
});

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('removes all instances of the specified item', () => {
  // Arrange
  const arr = ["NIKKI","MARY","MARY","MERCY"];
  const itemToRemove = "MARY";

  // Act
  const result = removeItem(arr, itemToRemove);

  // Assert
  expect(result).toEqual(["NIKKI" , "MERCY"]);
});