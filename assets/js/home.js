(function () {
  var cardsEl = document.getElementById("cards");
  var countEl = document.getElementById("count");
  var filterEl = document.getElementById("filter");
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function formatDate(iso) {
    var parts = String(iso || "").split("-");
    if (parts.length !== 3) return iso || "";
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    if (!year || !month || !day || month < 1 || month > 12) return iso;
    return day + " " + months[month - 1] + " " + year;
  }

  function safeHref(href) {
    if (typeof href !== "string") return "";
    var trimmed = href.trim();
    if (!trimmed || trimmed.indexOf("//") === 0) return "";
    if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return "";
    return trimmed;
  }

  function pageText(page) {
    return [page.title, page.summary, page.category, (page.tags || []).join(" ")]
      .join(" ")
      .toLowerCase();
  }

  function render(pages, query) {
    var q = query.trim().toLowerCase();
    var shown = pages.filter(function (page) {
      return !q || pageText(page).indexOf(q) !== -1;
    });
    cardsEl.replaceChildren();
    if (!shown.length) {
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = pages.length
        ? "No pages match that filter."
        : "No research pages yet. Add one in pages.json.";
      cardsEl.appendChild(empty);
    } else {
      shown.forEach(function (page) {
        var href = safeHref(page.href);
        var card = document.createElement(href ? "a" : "article");
        card.className = "card";
        if (href) card.href = href;

        var eyebrow = document.createElement("p");
        eyebrow.className = "eyebrow";
        eyebrow.textContent = page.category || "Research";
        card.appendChild(eyebrow);

        var title = document.createElement("h2");
        title.textContent = page.title || "Untitled page";
        card.appendChild(title);

        if (page.summary) {
          var summary = document.createElement("p");
          summary.className = "summary";
          summary.textContent = page.summary;
          card.appendChild(summary);
        }

        if (page.tags && page.tags.length) {
          var list = document.createElement("ul");
          list.className = "tags";
          page.tags.forEach(function (tag) {
            var item = document.createElement("li");
            item.textContent = tag;
            list.appendChild(item);
          });
          card.appendChild(list);
        }

        if (page.updated) {
          var meta = document.createElement("p");
          meta.className = "card-meta";
          var time = document.createElement("time");
          time.dateTime = page.updated;
          time.textContent = "Updated " + formatDate(page.updated);
          meta.appendChild(time);
          card.appendChild(meta);
        }

        cardsEl.appendChild(card);
      });
    }
    if (countEl) {
      var noun = shown.length === 1 ? "page" : "pages";
      countEl.textContent = shown.length + " " + noun;
    }
  }

  fetch("pages.json", { headers: { Accept: "application/json" } })
    .then(function (response) {
      if (!response.ok) throw new Error("pages.json returned " + response.status);
      return response.json();
    })
    .then(function (data) {
      var pages = (data && data.pages) || [];
      pages.sort(function (a, b) {
        return String(b.updated || "").localeCompare(String(a.updated || ""));
      });
      render(pages, filterEl ? filterEl.value : "");
      if (filterEl) {
        filterEl.addEventListener("input", function () {
          render(pages, filterEl.value);
        });
      }
    })
    .catch(function () {
      cardsEl.replaceChildren();
      var message = document.createElement("p");
      message.className = "status";
      message.textContent = "The page list could not be loaded from pages.json.";
      var link = document.createElement("a");
      link.href = "flights/del-bkk-dec-2026/";
      link.textContent = "Delhi ↔ Bangkok round trip, 11–18 Dec 2026";
      var wrap = document.createElement("p");
      wrap.appendChild(link);
      cardsEl.appendChild(message);
      cardsEl.appendChild(wrap);
      if (countEl) countEl.textContent = "";
    });
})();
