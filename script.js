let scoreArr = new Array();

function ncyu() {
  
  // 取得輸入的學號和成績
  let studentId =document.getElementById("studentId").value;
  let a = document.getElementById("chinese").value;
  let b = document.getElementById("english").value;
  let c = document.getElementById("math").value;

 
  if (studentId === "") {
    alert("請輸入學號！");
    return;
  }

  if (a === "" || b === "" || c === "") {
    alert("請輸入三科成績！");
    return;
  }

  studentId = Number(studentId);
  a = Number(a);
  b = Number(b);
  c = Number(c);

  if (studentId < 1 || studentId > 50) {
    alert("學號必須介於 1 到 50！");
    return;
  }

  if (a < 0 || a > 100 ||
      b < 0 || b > 100 ||
      c < 0 || c > 100) {
    alert("成績必須介於 0 到 100 分！");
    return;
  }

  let total = a + b + c;
  let average = total / 3;

  let result;

  if (average >= 60) {
    result = "及格";
  } else {
    result = "不及格";
  }

  document.getElementById("total").innerHTML =
    "總分：" + total;
  document.getElementById("average").innerHTML =
    "平均：" + average.toFixed(2);
  document.getElementById("pass").innerHTML =
    "成績狀態：" + result;

scoreArr.push({
  studentId: studentId,
  chinese: a,
  english: b,
  math: c,
  total: total,
  average: average.toFixed(2),
  result: result
});

  showRecord();
}

function showRecord() {

  let list = document.getElementById("list");
  list.innerHTML = "";
  scoreArr.forEach(function(value, index) {
    list.innerHTML +=
      '<div class="record">' +
      "第 " + (index + 1) + " 筆紀錄<br>" +
      "學號：" + value.studentId + "<br>" +
      "總分：" + value.total + "<br>" +
      "平均：" + value.average + "<br>" +
      "成績狀態：" + value.result +
      "</div><hr>";

  });
}

function clearRecord() {

  scoreArr = new Array();

  document.getElementById("list").innerHTML =
    "目前沒有成績紀錄";
  document.getElementById("total").innerHTML =
    "總分：尚未計算";
  document.getElementById("average").innerHTML =
    "平均：尚未計算";
  document.getElementById("pass").innerHTML =
    "成績狀態：尚未計算";
}
let cnt = 0;

let msg = new Array(
  "歡迎使用成績登記系統！",
  "記得確認自己的學號！",
);

let timer = setInterval("showMessage()", 2000);

function showMessage() {
  cnt = cnt % msg.length;

  document.getElementById("message").innerHTML = msg[cnt];

  cnt = cnt + 1;
}
