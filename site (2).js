/* دار القلم — بناء الصفحة من ملف الإعدادات config.js */
(function () {
  "use strict";

  var S = window.DAR_AL_QALAM;
  if (!S) { return; }

  var money = new Intl.NumberFormat("en-US");

  function waLink(text) {
    return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text);
  }

  function priceLabel(book) {
    if (book.price === null || book.price === undefined || book.price === "") {
      return "يُعلَن قريبًا";
    }
    return money.format(book.price) + " " + S.currency;
  }

  function orderMessage(book) {
    var msg = "السلام عليكم، عايز أطلب كتاب «" + book.title + "»";
    if (book.price !== null && book.price !== undefined && book.price !== "") {
      msg += " — " + money.format(book.price) + " " + S.currency;
    }
    return msg + ".";
  }

  /* ---- كروت الكتب ---- */
  var grid = document.getElementById("book-grid");
  if (grid && Array.isArray(S.books)) {
    S.books.forEach(function (book) {
      var card = document.createElement("article");
      card.className = "card";

      var cover = document.createElement("div");
      cover.className = "card-cover";
      var img = document.createElement("img");
      img.src = book.cover;
      img.alt = "غلاف كتاب «" + book.title + "»";
      img.width = 900;
      img.height = 1287;
      img.decoding = "async";
      cover.appendChild(img);
      card.appendChild(cover);

      var body = document.createElement("div");
      body.className = "card-body";

      if (book.flag) {
        var flag = document.createElement("p");
        flag.className = "card-flag";
        flag.textContent = book.flag;
        body.appendChild(flag);
      }

      var h3 = document.createElement("h3");
      h3.className = "card-title";
      h3.textContent = book.title;
      body.appendChild(h3);

      var line = document.createElement("p");
      line.className = "card-line";
      line.textContent = book.line;
      body.appendChild(line);

      var meta = document.createElement("p");
      meta.className = "card-meta";
      var pages = document.createElement("span");
      pages.textContent = money.format(book.pages) + " صفحة";
      meta.appendChild(pages);
      var sep = document.createElement("span");
      sep.className = "dot";
      sep.setAttribute("aria-hidden", "true");
      meta.appendChild(sep);
      var price = document.createElement("span");
      price.className = "card-price";
      price.textContent = priceLabel(book);
      meta.appendChild(price);
      body.appendChild(meta);

      var btn = document.createElement("a");
      btn.className = "btn btn-gold btn-full";
      btn.href = waLink(orderMessage(book));
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.24 8.24c0 4.54-3.7 8.21-8.24 8.21Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"/></svg><span>اطلب على واتساب</span>';
      body.appendChild(btn);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---- عدد الكتب في العنوان ---- */
  var countEl = document.getElementById("book-count");
  if (countEl && Array.isArray(S.books)) {
    var n = S.books.length;
    var words = ["", "كتاب واحد", "كتابان", "ثلاثة كتب", "أربعة كتب", "خمسة كتب",
                 "ستة كتب", "سبعة كتب", "ثمانية كتب", "تسعة كتب", "عشرة كتب"];
    countEl.textContent = (n >= 1 && n <= 10) ? words[n] : (n + " كتب");
  }

  /* ---- روابط واتساب العامة ---- */
  var general = "السلام عليكم، عايز أستفسر عن كتب دار القلم.";
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(general);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---- أرقام الطلب في صفحة التواصل ---- */
  document.querySelectorAll("[data-phone=whatsapp]").forEach(function (el) {
    el.textContent = S.whatsappDisplay;
  });
  document.querySelectorAll("[data-phone=vodafone]").forEach(function (el) {
    el.textContent = S.vodafoneCash;
  });

  /* ---- نسخ رقم فودافون كاش ---- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      var label = btn.getAttribute("data-label") || btn.textContent;
      var done = function () {
        btn.classList.add("copied");
        btn.textContent = "تم النسخ";
        setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove("copied");
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () {});
      } else {
        var t = document.createElement("textarea");
        t.value = value;
        document.body.appendChild(t);
        t.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(t);
      }
    });
  });

  /* ---- سنة التذييل ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
