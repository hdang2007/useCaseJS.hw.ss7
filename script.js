// dữ liệu
let employeeName = "Nguyen Van A";
let employeeSalary = 10000000;

console.log("Thong tin nhan vien:");
console.log("Ten: " + employeeName);
console.log("Luong: " + employeeSalary);

// Function Declaration
// use case: hàm chính, tính lương mới sau khi tăng
function increaseSalary(salary) {
    let newSalary = salary + salary * 0.1;
    return newSalary;
}

let salaryAfterIncrease = increaseSalary(employeeSalary);
console.log("Luong sau khi tang 10%:");
console.log(salaryAfterIncrease);

// Function Expression
// use case: tính tiền thưởng riêng lẻ
let calculateBonus = function (salary) {
    let bonus = salary * 0.05;
    return bonus;
};

let bonusMoney = calculateBonus(salaryAfterIncrease);
console.log("Tien thuong:");
console.log(bonusMoney);

// Arrow Function
// use case: tính tổng thu nhập 
let calculateTotalIncome = (salary, bonus) => {
    let total = salary + bonus;
    return total;
};

let totalIncome = calculateTotalIncome(salaryAfterIncrease, bonusMoney);
console.log("Tong thu nhap:");
console.log(totalIncome);

// Anonymous Function
// use case: thông báo, chỉ dùng 1 lần
setTimeout(function () {
    console.log("Da cap nhat luong xong");
}, 1000);

