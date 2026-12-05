(function () {
  var config = window.GFJ_SITE || {};
  var id = String(config.youtubeId || "").trim();
  var type = String(config.youtubeType || "video").toLowerCase();
  var frame = document.getElementById("worship-player");
  var listen = document.getElementById("worship-listen");
  if (!frame) return;

  function showPlaceholder(message) {
    frame.className = "player is-placeholder";
    frame.textContent = "";
    var box = document.createElement("div");
    box.className = "player-fallback";
    var tag = document.createElement("p");
    tag.className = "tag";
    tag.textContent = "Placeholder";
    var note = document.createElement("p");
    note.textContent = message;
    box.appendChild(tag);
    box.appendChild(note);
    frame.appendChild(box);
    if (listen) {
      listen.href = "#worship";
      listen.setAttribute("aria-disabled", "true");
    }
  }

  if (!id) {
    showPlaceholder("A worship video has not been chosen yet. Add a YouTube video or playlist ID in js/site-config.js.");
    return;
  }

  var src;
  var watch;
  if (type === "playlist") {
    src = "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(id);
    watch = "https://www.youtube.com/playlist?list=" + encodeURIComponent(id);
  } else {
    src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?rel=0";
    watch = "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
  }

  var iframe = document.createElement("iframe");
  iframe.src = src;
  iframe.title = "Worship and praise";
  iframe.loading = "lazy";
  iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  frame.className = "player";
  frame.textContent = "";
  frame.appendChild(iframe);

  if (listen) {
    listen.href = watch;
    listen.target = "_blank";
    listen.rel = "noopener noreferrer";
    listen.removeAttribute("aria-disabled");
  }
})();
