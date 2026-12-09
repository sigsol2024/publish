(function () {
  var phones = [
    ["0806 771 4453", "tel:+2348067714453"],
    ["0813 880 2887", "tel:+2348138802887"],
    ["0816 604 5472", "tel:+2348166045472"],
    ["0902 689 6847", "tel:+2349026896847"]
  ];
  var emails = [
    ["reservations@vcphotels.com", "mailto:reservations@vcphotels.com"],
    ["sales@vcphotels.com", "mailto:sales@vcphotels.com"]
  ];

  var dialog = document.createElement("dialog");
  dialog.className = "vcp-x-modal";
  dialog.setAttribute("aria-labelledby", "vcp-x-modal-title");

  var card = document.createElement("div");
  card.className = "vcp-x-modal-card";

  var close = document.createElement("button");
  close.type = "button";
  close.className = "vcp-x-modal-close";
  close.setAttribute("aria-label", "Close");
  close.textContent = "Close";

  var title = document.createElement("h2");
  title.id = "vcp-x-modal-title";

  var lead = document.createElement("p");
  lead.className = "vcp-x-modal-lead";

  var list = document.createElement("div");
  list.className = "vcp-x-modal-list";

  var chat = document.createElement("button");
  chat.type = "button";
  chat.className = "vcp-x-modal-chat";
  chat.textContent = "You can use the live chat button to speak to an agent now.";

  card.append(close, title, lead, list, chat);
  dialog.append(card);
  document.body.appendChild(dialog);

  function fill(items) {
    list.replaceChildren();
    items.forEach(function (item) {
      var link = document.createElement("a");
      link.href = item[1];
      link.textContent = item[0];
      list.appendChild(link);
    });
  }

  function open(kind) {
    if (kind === "email") {
      title.textContent = "Email us";
      lead.textContent = "Write to either address.";
      fill(emails);
    } else {
      title.textContent = "Reserve now";
      lead.textContent = "Call any of these numbers.";
      fill(phones);
    }
    dialog.showModal();
  }

  close.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  chat.addEventListener("click", function () {
    if (typeof window.smartsupp === "function") {
      window.smartsupp("chat:open");
    }
    dialog.close();
  });

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-vcp-contact]");
    if (!trigger) return;
    if (typeof dialog.showModal !== "function") return;
    event.preventDefault();
    open(trigger.getAttribute("data-vcp-contact"));
  });
})();
