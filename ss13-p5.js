function calculateOddEvenSums() {
  // Tạo mảng ngẫu nhiên từ 10-20 phần tử
  const arrayLength = Math.floor(Math.random() * 11) + 10; // 10-20 phần tử
  const numberArray = [];

  // Khởi tạo mảng với số ngẫu nhiên
  for (let i = 0; i < arrayLength; i++) {
    numberArray.push(Math.floor(Math.random() * 100) + 1); // Số từ 1-100
  }

  console.log("🔢 Mảng số ngẫu nhiên:", numberArray);
  console.log("📊 Số phần tử:", arrayLength);

  // Tính tổng số lẻ (dùng for)
  let oddSum = 0;
  for (let i = 0; i < numberArray.length; i++) {
    if (numberArray[i] % 2 !== 0) {
      oddSum += numberArray[i];
    }
  }

  // Tính tổng số chẵn (dùng while)
  let evenSum = 0;
  let index = 0;
  while (index < numberArray.length) {
    if (numberArray[index] % 2 === 0) {
      evenSum += numberArray[index];
    }
    index++;
  }

  // Hiển thị kết quả
  alert(
    `📊 KẾT QUẢ:\n\nMảng: ${numberArray.join(
      ", "
    )}\n\nTổng số LẺ: ${oddSum}\nTổng số CHẴN: ${evenSum}`
  );

  console.log("🎯 Tổng số LẺ:", oddSum);
  console.log("🎯 Tổng số CHẴN:", evenSum);
}

// Chạy chương trình
calculateOddEvenSums();
