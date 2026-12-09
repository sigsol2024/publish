var _smartsupp = window._smartsupp || {};
_smartsupp.key = "YOUR_SMARTSUPP_CODE";
_smartsupp.color = "#570013";
_smartsupp.offsetY = 84;
window.smartsupp ||
  (function (d) {
    var s, c, o;
    o = smartsupp = function () {
      o._.push(arguments);
    };
    o._ = [];
    s = d.getElementsByTagName("script")[0];
    c = d.createElement("script");
    c.type = "text/javascript";
    c.charset = "utf-8";
    c.async = true;
    c.src = "https://www.smartsuppchat.com/loader.js?";
    s.parentNode.insertBefore(c, s);
  })(document);
