let number_old = prompt(`Nhập số sách cũ: `);

let number_new = prompt(`Nhập vào số sách mới: `);

number_old = Number(number_old);
number_new = Number(number_new);

let sum = number_new + number_old;
console.log(`Tổng số sách hiện tại: ${sum}`);
