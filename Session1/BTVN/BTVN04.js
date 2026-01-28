let nameBook = prompt(`Mời bạn nhập vào tên sách: `);

console.log(`Tên gốc: ${nameBook} `);

let nameLower = nameBook.toLocaleLowerCase();
console.log(`Tên sau khi viết thường: ${nameLower}`);

let nameUpper = nameBook.toLocaleUpperCase();
console.log(`Tên sau khi viêt hoa: ${nameUpper}`);
