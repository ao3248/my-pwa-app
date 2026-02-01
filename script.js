const memo = document.getElementById("memo");
const save = document.getElementById("save");

memo.value = localStorage.getItem("memo") || "";

save.onclick = () => {
  localStorage.setItem("memo", memo.value);
  alert("保存しました！");
};
