(function () {
  var offers = {
    home: {
      label: "Christmas at Victoria Crown Plaza",
      detail: "Christmas stays and Alo Alo dining at Victoria Crown Plaza, Victoria Island.",
      subject: "Christmas enquiry — Victoria Crown Plaza"
    },
    packages: {
      label: "Christmas hotel packages",
      detail: "Christmas stay packages at Victoria Crown Plaza, Victoria Island.",
      subject: "Christmas packages enquiry — VCP"
    },
    "deluxe-king": {
      label: "Deluxe King Christmas offer",
      detail: "Deluxe King at Victoria Crown Plaza — ₦200,000 per night (was ₦300,000), inclusive of buffet breakfast. Valid until 31 December.",
      subject: "Deluxe King Christmas offer enquiry — VCP"
    },
    dining: {
      label: "Christmas dining at Alo Alo",
      detail: "Christmas Eve, Christmas Day or Boxing Day buffet at Alo Alo, Victoria Crown Plaza.",
      subject: "Alo Alo Christmas dining enquiry — VCP"
    },
    "crown-family": {
      label: "Crown Family Christmas",
      detail: "Crown Family Christmas package, 24–27 December 2026. Deluxe Twin ₦1,999,000 or Studio Suite ₦2,199,000 for a family of four.",
      subject: "Crown Family Christmas enquiry — VCP"
    },
    "festive-retreat": {
      label: "The Festive Retreat",
      detail: "The Festive Retreat — Studio Suite for two at ₦600,000 per night, with breakfast and a massage for two.",
      subject: "Festive Retreat enquiry — VCP"
    },
    "festive-escape": {
      label: "Festive Family Escape",
      detail: "Festive Family Escape — Deluxe Twin at ₦350,000 per night (minimum two nights), breakfast for four.",
      subject: "Festive Family Escape enquiry — VCP"
    },
    eve: {
      label: "The Christmas Eve Soirée",
      detail: "The Christmas Eve Soirée at Alo Alo — buffet dinner from 6:00 PM on 24 December 2026, ₦40,500 per person.",
      subject: "Christmas Eve Soirée enquiry — Alo Alo"
    },
    day: {
      label: "The Grand Christmas Table",
      detail: "The Grand Christmas Table at Alo Alo on 25 December 2026 — lunch from 1:00 PM ₦75,000, dinner from 6:00 PM ₦40,500 per person.",
      subject: "Grand Christmas Table enquiry — Alo Alo"
    },
    boxing: {
      label: "The Boxing Day Feast",
      detail: "The Boxing Day Feast at Alo Alo on 26 December 2026 — lunch or dinner from ₦40,500 per person.",
      subject: "Boxing Day Feast enquiry — Alo Alo"
    }
  };

  var calls = [
    { label: "0806 771 4453", href: "tel:+2348067714453" }
  ];
  var whatsapps = [
    { label: "0816 604 5472", phone: "2348166045472" }
  ];
  var emailAddresses = [
    "reservations@vcphotels.com",
    "sales@vcphotels.com"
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
  var chatIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  chatIcon.setAttribute("viewBox", "0 0 24 24");
  chatIcon.setAttribute("aria-hidden", "true");
  chatIcon.setAttribute("class", "vcp-x-modal-chat-icon");
  var chatPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  chatPath.setAttribute("fill", "currentColor");
  chatPath.setAttribute("d", "M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z");
  chatIcon.appendChild(chatPath);
  var chatLabel = document.createElement("span");
  chatLabel.textContent = "Or use the Livechat";
  chat.append(chatIcon, chatLabel);

  card.append(close, title, lead, list, chat);
  dialog.append(card);
  document.body.appendChild(dialog);

  function offerFrom(key) {
    return offers[key] || offers.home;
  }

  function interestMessage(offer) {
    return "Hello, I am interested in " + offer.detail + " Please share availability. Thank you.";
  }

  function svgIcon(kind) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "vcp-x-modal-action-icon");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("fill", "currentColor");
    if (kind === "whatsapp") {
      path.setAttribute(
        "d",
        "M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 2.08.55 4.1 1.6 5.88L2 22l4.43-1.16a9.86 9.86 0 0 0 5.61 1.72h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.75 14.05c-.24.68-1.4 1.25-1.93 1.33-.5.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.4-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.36.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.28.29-.12.57.16.28.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.61-.13.25.09 1.6.75 1.87.89.27.14.45.21.52.32.07.12.07.68-.17 1.36z"
      );
    } else if (kind === "email") {
      path.setAttribute(
        "d",
        "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
      );
    } else {
      path.setAttribute(
        "d",
        "M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"
      );
    }
    svg.appendChild(path);
    return svg;
  }

  function makeLink(href, text, kind, tag) {
    var link = document.createElement("a");
    link.href = href;
    link.className = "vcp-x-modal-action vcp-x-modal-action--" + kind;
    if (kind === "whatsapp") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    var meta = document.createElement("span");
    meta.className = "vcp-x-modal-action-copy";
    var badge = document.createElement("span");
    badge.className = "vcp-x-modal-action-badge";
    badge.textContent = tag;
    var number = document.createElement("span");
    number.className = "vcp-x-modal-action-number";
    number.textContent = text;
    meta.append(badge, number);
    link.append(svgIcon(kind), meta);
    return link;
  }

  function fillPhone(offer) {
    list.replaceChildren();
    var message = encodeURIComponent(interestMessage(offer));
    calls.forEach(function (item) {
      list.appendChild(makeLink(item.href, item.label, "call", "Call"));
    });
    whatsapps.forEach(function (item) {
      list.appendChild(
        makeLink(
          "https://wa.me/" + item.phone + "?text=" + message,
          item.label,
          "whatsapp",
          "WhatsApp"
        )
      );
    });
  }

  function fillEmail(offer) {
    list.replaceChildren();
    var body = encodeURIComponent(interestMessage(offer));
    var subject = encodeURIComponent(offer.subject);
    emailAddresses.forEach(function (address) {
      list.appendChild(
        makeLink(
          "mailto:" + address + "?subject=" + subject + "&body=" + body,
          address,
          "email",
          "Email"
        )
      );
    });
  }

  function open(kind, offerKey) {
    var offer = offerFrom(offerKey);
    if (kind === "email") {
      title.textContent = "Email us";
      lead.textContent = "We will pre-fill your interest in " + offer.label + ".";
      fillEmail(offer);
    } else {
      title.textContent = "Reserve now";
      lead.textContent =
        "Call or WhatsApp below. WhatsApp opens with your interest in " +
        offer.label +
        ".";
      fillPhone(offer);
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
    open(trigger.getAttribute("data-vcp-contact"), trigger.getAttribute("data-vcp-offer"));
  });
})();
