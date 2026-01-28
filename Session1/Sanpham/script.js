console.log(`-----PHIẾU NHẬP KHO----- `);

let bookName = prompt(`Mời bạn nhập vào tên sách `);

let author = prompt(`Mời bạn nhập vào tên tác giả `);

let yearBook = prompt(`Mời bạn nhập vào năm xuất bản của sách `);

let moneyBook = prompt(`Mời bạn nhập vào giá tiền của sách `);

let quantity = prompt(`Nhập vào số lượng sách nhập vào `);

author = author.toLocaleUpperCase();
bookName = bookName.toLocaleUpperCase();
author.trim();
yearBook.trim();

numberRandom = Math.floor(Math.random() * 1000) + 1;
const maSach = `Mã sách: ${author.slice(0, 3)}${yearBook}-${numberRandom}`;
console.log(`${maSach}`);
console.log(`Tên sách: ${bookName}`);
console.log(`Tác giả: ${author} `);
console.log(`Năm xuất bản: ${yearBook}`);

ageBook = 2026 - yearBook;
console.log(`Tuổi sách: ${ageBook}`);
moneyBook = Number(moneyBook);
quantity = Number(quantity);
console.log(`Tổng giá trị: ${moneyBook * quantity} VNĐ`);
nganKe = Math.floor(Math.random() * 10);
console.log(`Ngăn kê gợi ý: Kệ số  ${nganKe}`);
