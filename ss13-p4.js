let num = prompt("Nhập vào số tự nhiên bất kỳ có 2 số trở lên").split("");

let max = Number(num[0]);

for (let i = 1; i < num.length; i++) {
  if (max < Number(num[i])) {
    max = Number(num[i]);
  }
}
console.log(`Giá trị lớn nhất = ${max}`);
