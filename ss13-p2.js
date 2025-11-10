/*function checkNumberInArray() {
  const numberArray = [10, 25, 36, 42, 58, 67, 73, 89, 91, 100];

  console.log(" Các số may mắn:", numberArray.join(", "));

  let userNumber = parseInt(prompt("Nhập một số bất kỳ (1-100):"));

  if (numberArray.includes(userNumber)) {
    alert(" BINGO! Chúc mừng bạn!");
    console.log(` Số ${userNumber} có trong mảng!`);
  } else {
    alert("Chúc bạn may mắn lần sau!");
    console.log(` Số ${userNumber} không có trong mảng`);
  }
}

checkNumberInArray();*/

let arr = [10, 20, 30, 40, 50, 60, 70, 80, 90];
let search = Number(prompt("Nhập vào số cần tìm: "));
let hasNumber = false;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] === search) {
    hasNumber = true;
  }
}
if (hasNumber) {
  alert("Bingo");
} else {
  alert("Chúc bạn may mắn lần sau");
}
