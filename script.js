// 言語の選択を、外側のクリックとEscキーで閉じる
document.addEventListener("click", function (e) {
  document.querySelectorAll("details.lang[open]").forEach(function (d) {
    if (!d.contains(e.target)) d.removeAttribute("open");
  });
});
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  document.querySelectorAll("details.lang[open]").forEach(function (d) {
    d.removeAttribute("open");
    d.querySelector("summary").focus();
  });
});
