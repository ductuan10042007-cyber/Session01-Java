let nameBook = prompt(`Mời bạn nhập vào tên sách: `);

let numberBook = prompt(`Số tự tự của sách trong thư viện: `);

console.log(`Tên sách gốc: ${nameBook}`);
nameBook.trim();
nameBook = nameBook.toLocaleUpperCase();
numberBook.trim();

console.log(`Tên sách sau chuẩn hóa: LIB - ${nameBook} - ${numberBook}`);
