// OnMouseover Event
document.getElementById("mouseoverBtn").onmouseover = function () {
  document.getElementById("mouseoverBtn").style.backgroundColor = "#0d6efd";
  document.getElementById("mouseoverBtn").style.borderColor = "#0d6efd";
};

// OnMouseout Event
document.getElementById("mouseoutBtn").onmouseout = function () {
  document.getElementById("mouseoutBtn").style.backgroundColor = "#ffc107";
  document.getElementById("mouseoutBtn").style.borderColor = "#ffc107";
  document.getElementById("mouseoutBtn").style.color = "#000";
};

// Onclick Event
document.getElementById("clickBtn").onclick = function () {
  document.getElementById("clickBtn").style.backgroundColor = "#198754";
  document.getElementById("clickBtn").style.borderColor = "#198754";
};

// Ondblclick Event
document.getElementById("dblclickBtn").ondblclick = function () {
  document.getElementById("dblclickBtn").style.backgroundColor = "#6f42c1";
  document.getElementById("dblclickBtn").style.borderColor = "#6f42c1";
};

// Onfocus Event
document.getElementById("focusInput").onfocus = function () {
  document.getElementById("focusInput").style.backgroundColor = "#fff3cd";
  document.getElementById("focusInput").style.borderColor = "#ffc107";
};

// Onblur Event
document.getElementById("blurInput").onblur = function () {
  document.getElementById("blurInput").value = document
    .getElementById("blurInput")
    .value.toUpperCase();
};
