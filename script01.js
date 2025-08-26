// answer: e
let ramdomLetters = 'abcdef';
console.log(ramdomLetters.charAt(4));

// concat
let houseNumber = '1550';
let streetName = 'San Juan';
console.log(houseNumber.concat(' ',streetName));

//indexOf
let last_name = 'warthon';
console.log(last_name.indexOf('t'));

// split
let message = 'a,e,i,0,u';
console.log(message);
let arr = message.split(',');
console.log(arr);

console.log(message.charAt(2)); // e

//console.log(arr,charAt(2)); // error
console.log(arr[2]); // i

//substring
let phoneNumber = '437-436-5480';
console.log(phoneNumber.substring(3,8)); // -436-
console.log(phoneNumber.substring(0,3)); // 437
console.log(phoneNumber.substring(8)); //5480

//slice
let phoneNumber2 = '+1 (437)-436-5480';
console.log('Length: ',phoneNumber2.length);
console.log('international code: ',phoneNumber2.slice(0,2));
console.log('city code: ',phoneNumber2.slice(4,7));
console.log('last four numbers: ',phoneNumber2.slice(-4));
console.log('last four numbers: ',phoneNumber2.slice(13));
console.log('last four numbers: ',phoneNumber2.slice(phoneNumber2.length-4));
