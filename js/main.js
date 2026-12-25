(() => {
  "use strict";

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }));
  }

  document.querySelectorAll("[data-year]").forEach(node => {
    node.textContent = new Date().getFullYear();
  });

  const chapterContent = document.getElementById("chapter-content");
  if (!chapterContent) return;

  const chapters = [
    { file: "chap1.html", title: "The God Who Produces Fruit" },
    { file: "chap2.html", title: "The Garden, the Vine, and the Branches" },
    { file: "chap3.html", title: "The Spirit and the New Creation" },
    { file: "chap4.html", title: "The Conflict Within: Flesh Against Spirit" },
    { file: "chap5.html", title: "The Difference Between Spiritual Activity and Spiritual Maturity" },
    { file: "chap6.html", title: "Love: The Character That Defines the Kingdom" },
    { file: "chap7.html", title: "Joy: The Strength Beyond Circumstances" },
    { file: "chap8.html", title: "Peace: The Presence of Wholeness in a Divided World" },
    { file: "chap9.html", title: "Patience: The Discipline of Spiritual Endurance" },
    { file: "chap10.html", title: "Kindness: The Theology of How We Treat People" },
    { file: "chap11.html", title: "Goodness: The Moral Integrity of a Spirit-Formed Life" },
    { file: "chap12.html", title: "Faithfulness: The Character of a Trustworthy Believer" },
    { file: "chap13.html", title: "Gentleness: The Strength of a Surrendered Heart" },
    { file: "chap14.html", title: "Self-Control: The Government of the Inner Life" },
    { file: "chap15.html", title: "When Gifts Outgrow Character" },
    { file: "chap16.html", title: "The Pulpit and the Private Life" },
    { file: "chap17.html", title: "The Church That Speaks of Love but Practices Division" },
    { file: "chap18.html", title: "The Misuse of Spiritual Authority" },
    { file: "chap19.html", title: "Abiding, Growing, and Bearing Fruit" },
    { file: "chap20.html", title: "The Evidence of a Life Transformed" },
    { file: "epilogue.html", title: "The Fruit Must Remain" }
  ];

  const params = new URLSearchParams(window.location.search);
  const requested = params.get("chapter") || "chap1.html";
  const currentIndex = chapters.findIndex(chapter => chapter.file === requested);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const current = chapters[safeIndex];

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function renderManuscript(source) {
    const blocks = source.trim().split(/\n\s*\n/);
    return blocks.map(block => {
      const text = block.trim();
      if (!text) return "";
      if (text.startsWith("# ")) return "<h1>" + escapeHTML(text.slice(2)) + "</h1>";
      if (text.startsWith("## ")) return "<h2>" + escapeHTML(text.slice(3)) + "</h2>";
      if (text.startsWith("> ")) return "<blockquote>" + escapeHTML(text.replace(/^>\s?/gm, "")) + "</blockquote>";
      return "<p>" + escapeHTML(text).replace(/\n/g, " ") + "</p>";
    }).join("\n");
  }

  document.title = current.title + " | The Fruit We Have Forgotten";
  fetch(current.file)
    .then(response => {
      if (!response.ok) throw new Error("The chapter could not be loaded.");
      return response.text();
    })
    .then(source => {
      chapterContent.innerHTML = renderManuscript(source);
      const previous = document.getElementById("previous-chapter");
      const next = document.getElementById("next-chapter");
      if (safeIndex > 0) {
        previous.href = "reader.html?chapter=" + encodeURIComponent(chapters[safeIndex - 1].file);
        previous.innerHTML = "<span>Previous</span><strong>" + escapeHTML(chapters[safeIndex - 1].title) + "</strong>";
      } else {
        previous.href = "book.html";
        previous.innerHTML = "<span>Start</span><strong>Contents</strong>";
      }
      if (safeIndex < chapters.length - 1) {
        next.href = "reader.html?chapter=" + encodeURIComponent(chapters[safeIndex + 1].file);
        next.innerHTML = "<span>Next</span><strong>" + escapeHTML(chapters[safeIndex + 1].title) + "</strong>";
      } else {
        next.href = "index.html";
        next.innerHTML = "<span>Return</span><strong>Book Home</strong>";
      }
    })
    .catch(() => {
      chapterContent.innerHTML = "<h2>Chapter unavailable</h2><p>The requested reading could not be loaded. Please return to the <a href='book.html'>book contents</a> and choose a chapter.</p>";
    });
})();