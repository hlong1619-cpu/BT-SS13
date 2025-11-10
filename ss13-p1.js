let array = [];

for (let i = 0; i < 10; i++) {
  let phanTuNgaunhien = Math.floor(Math.random() * 100) + 1;
  array.push(phanTuNgaunhien);
}

console.log("Mảng gồm 10 phần tử ngẫu nhiên:");
console.log(array);
