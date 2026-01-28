let nameBook = prompt(`Mời bạn nhập vào tên sách `);

let ageBook = prompt(`Năm xuất bản của sách `);

ageBook = Number(ageBook);

let yearBook = 2026 - ageBook;

console.log(`Sách: ${nameBook}`);
console.log(`Năm xuất bản: ${ageBook}`);
console.log(`Tuổi của sách: ${yearBook}`);
