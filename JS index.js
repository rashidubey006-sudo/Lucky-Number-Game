const naam = prompt("Enter Your Name :");

let luckyNum = [12, 10, 9, 7, 2, 1, 0]

let userNum = Math.floor (Math.random()*13);
console.log("Juwari Name :", naam.toUpperCase());
console.log("lucky num:",userNum);


if (userNum===luckyNum[0]){
    console.log("YOU WIN 1000 Rs");
}
else if (userNum===luckyNum[1]){
    console.log("150 rupiya dega!!");

}
else if (userNum===luckyNum[2]){
    console.log("2 rupiya bala choclate");
}
else if (userNum===luckyNum[3]){
    console.log("Global college ka canteen mai chaiii");
}
else if (userNum===luckyNum[4]){
    console.log("YOU WIN 3000 Rs");
}
else if (userNum===luckyNum[5]){
    console.log("YOU WIN 600 Rs");
}
else if (userNum===luckyNum[6]){
    console.log("YOU WIN 5 Rs");
}
else{
     console.log("kuch nahi milega");

}
