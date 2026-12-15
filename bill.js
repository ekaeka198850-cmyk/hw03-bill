// bill.js - split restaurant bill evenly with whole sheres and checks

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const Leftover = bill % friends;
const eachShare = (bill - Leftover) / friends;

const isEvenFriends = (friends % 2) === 0;
const isOddFriends =(friends % 2) ===1;

const hasEnoughWalletAndPositiveBill = (wallet >= eachShare) && (bill > 0);

// Number("ten") returns NaN (Not-a-Number) because "ten" is not-numberic text and cannot be converted to a number.
const invalidNumber = Number("ten");
 
console.log("Bill:", bill);
console.log("Leftover:", Leftover);
console.log("Each whole share:", eachShare);
console.log("Friends count is even:", isEvenFriends);
console.log("Friends count is odd:", isOddFriends);
console.log("Wallet >= share && bill > 0:", hasEnoughWalletAndPositiveBill);
console.log('Number("ten"):', invalidNumber);