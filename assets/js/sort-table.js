(function () {
  function cellValue(cell, type) {
    var raw = cell.getAttribute("data-sort");
    if (type === "number") {
      if (raw == null || raw === "") return null;
      var num = parseFloat(raw);
      return Number.isNaN(num) ? null : num;
    }
    if (raw != null && raw !== "") return raw.toLowerCase();
    return cell.textContent.trim().toLowerCase();
  }

  function sortBy(table, headers, index, forceDir) {
    var th = headers[index];
    var type = th.getAttribute("data-type") || "text";
    var current = th.getAttribute("aria-sort");
    var next = forceDir || (current === "ascending" ? "desc" : "asc");
    headers.forEach(function (header) {
      header.setAttribute("aria-sort", "none");
    });
    th.setAttribute("aria-sort", next === "desc" ? "descending" : "ascending");
    var tbody = table.tBodies[0];
    var rows = Array.prototype.slice.call(tbody.rows);
    var dir = next === "desc" ? -1 : 1;
    rows.sort(function (a, b) {
      var av = cellValue(a.cells[index], type);
      var bv = cellValue(b.cells[index], type);
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
    rows.forEach(function (row) {
      tbody.appendChild(row);
    });
  }

  document.querySelectorAll("table.sortable").forEach(function (table) {
    var headers = Array.prototype.slice.call(table.tHead.rows[0].cells);
    headers.forEach(function (th, index) {
      var label = th.textContent.trim();
      var button = document.createElement("button");
      button.type = "button";
      button.className = "sort-btn";
      button.textContent = label;
      button.setAttribute("aria-label", "Sort by " + label);
      th.textContent = "";
      th.appendChild(button);
      th.setAttribute("aria-sort", "none");
      button.addEventListener("click", function () {
        sortBy(table, headers, index);
      });
    });
    headers.forEach(function (th, index) {
      var preset = th.getAttribute("data-default-sort");
      if (preset === "asc" || preset === "desc") sortBy(table, headers, index, preset);
    });
  });
})();
