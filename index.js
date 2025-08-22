let numberArr = [];
let submit = function () {
    let number = document.getElementById("number_id").value * 1;
    numberArr.push(number);
    document.getElementById("array").innerHTML = 
    `${numberArr}` 
}; 
let tinhTong = function () {
let tongDuong = 0;
        numberArr.forEach((sum) => { 
            if (sum > 0) {
                tongDuong = tongDuong + sum;
            }
    document.getElementById("tongDuong").innerHTML = `Tổng số dương: ${tongDuong}`;

});
};
let demSo = function () {
    let soDuong = 0;
    numberArr.forEach((sum) => { 
        if (sum > 0) {
            soDuong++;
        }
});
document.getElementById("soDuong").innerHTML = `Số dương: ${soDuong}` 
};

let timMin = function () {
    let soMin = numberArr[0];
    numberArr.forEach((min) => { 
        if (min < soMin) {
            soMin = min;
        }
     });
     document.getElementById("soMin").innerHTML = `Số nhỏ nhất :${soMin}`;
};

let duongArr = [];
let timMinDuong = function () {
    numberArr.forEach((min) => { 
        if (min > 0) {
            duongArr.push(min);
        }
     });
     if (duongArr.length === 0) {
        document.getElementById("minDuong").innerHTML = `Không có số dương`;
        return;
     }
     let minDuong = duongArr [0];
     duongArr.forEach((min) => {
        if (min < minDuong) {
            minDuong = min;
        }
     });
     document.getElementById("minDuong").innerHTML = `Số dương nhỏ nhất: ${minDuong}`;
};

let timSoChan = function () {
    let lastEven = -1;
    for (let i = 0; i < numberArr.length; i++) {
        n = numberArr[i];
        if (n % 2 == 0) {
            lastEven = n;
        }
        document.getElementById("soChan").innerHTML = ` Số chẳn cuối cùng ${lastEven}`;
    };
    return lastEven;
}
/* Đổi chỗ 2 giá trị trong mảng theo vị trí (Cho nhập vào 2 vị trí muốn đổi chỗ giá trị).
 Vị trí là index của phần tử trong mảng.
Để gán giá trị vào 1 vị trí(index) trong mảng => array[index] = giá trị;
Tạo 1 biến tạm, gán giá trị của phần tử ở vị trí 1 vào biến tạm
Gán giá trị của phần tử ở vị trí 2 vào vị trí 1
Gán giá trị biến tạm vào vị trí 2 */

let doiCho = function () {
 let index1 = document.getElementById("index_1").value * 1;
 let index2 = document.getElementById("index_2").value * 1;
 if (index1 < 0 || index1 >= numberArr[index1] || index2 < 0 || index2 >= numberArr[index2]) { 
    document.getElementById("change").innerHTML = `Mảng sau khi đổi là: ${numberArr.join(",")}`;
 };
 if (index1 == index2) {
    document.getElementById("change").innerHTML = `Mảng sau khi đổi là: ${numberArr.join(",")}`;
 };
 let tam = numberArr[index1];
 numberArr[index1] = numberArr[index2];
 numberArr[index2] = tam;
 document.getElementById("change").innerHTML = `Mảng sau khi đổi là: ${numberArr.join(",")}`;
};

let sapXep = function () {
    if (!numberArr.length) {
        document.getElementById("arrange").innerHTML = `Mảng sau khi sắp xếp:0`;
        return;
    };
    let sorted = [...numberArr].sort((a,b) => { 
        if (a < b) {
            return -1;
        } else if (a > b) {
            return 1;
        } else return 0;
     });
     document.getElementById("arrange").innerHTML= `Mảng sau khi sắp xếp: ${sorted}`;
};
 function prime(n) {
    if (!Number.isInteger(n) || n <= 1) {
        return false;
    };
    if (n == 2) {
        return true;
    };
    if (n % 2 == 0) {
        return false;
    };
    for (let i = 3; i * i <= n; i +=2) {
        if (n % i == 0) {
            return false;
        }
    }
    return true;
 };
 let timSoNguyenTo = function () {
    if (!Array.isArray(numberArr) || numberArr.length == 0) {
        document.getElementById("prime").innerHTML = `Không có số nguyên tố`;
        return -1;
    };
    let primeNumber = -1;
    for (let x of numberArr) {
        let v = Number(x);
        if (Number.isInteger(v) && prime(v)) {
            primeNumber = v;
            break;
        }
    };
    document.getElementById("prime").innerHTML = primeNumber == -1 ?`Không có số nguyên tố`: `Số nguyên tố đầu tiên: ${primeNumber}`;
    return primeNumber;
 };

// Mảng chứa các số người dùng nhập (có thể là thực hoặc nguyên)
let numberArr2 = [];

 let array2 = function() {
  document.getElementById("array_2").textContent = `${numberArr2.join(", ")}`;
}

let addNumber = function () {
  let soN = document.getElementById("soN").value *1;
  if (Number.isFinite(soN)) {
    numberArr2.push(soN);
    array2();
  }
};

let demSN = function () {
  let count = 0;
  for (let x of numberArr2) {
    if (Number.isInteger(x)) {
        count++};
  }
  document.getElementById("integer").textContent = `Số nguyên: ${count}`;
  return count;
};

let compare = function () {
    let comN = document.getElementById("results").value * 1;
    if (!Array.isArray(numberArr) || numberArr.length == 0) {
        document.getElementById("results").innerHTML = `Số âm = Số dương`;
        return;
    };
    let soA = 0;
    let soD = 0;
    for (let n of numberArr) {
        if (n > 0) {
            soD++;
        } else if (n < 0) {
            soA++;
        } else soA = soD;
    };
    let results =
    soD > soA ? "Số dương > Số âm" :
    soD < soA ? "Số âm > Số dương" :
                "Số âm = Số dương";
    document.getElementById("results").innerHTML = `${results}`;
};










































