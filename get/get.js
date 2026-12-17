// 端末に合うストアへ移る。判別できない時（パソコンなど）は2つのボタンを残す。
(function () {
  var ua = navigator.userAgent;
  // iPadOS は Mac を名乗るので、指で触れる Mac は iPad とみなす
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var target = ios ? document.getElementById('ios') : /Android/.test(ua) ? document.getElementById('android') : null;
  if (!target) return;
  document.getElementById(ios ? 'android' : 'ios').hidden = true;
  // 戻るボタンでこのページに帰らないよう replace を使う
  location.replace(target.href);
})();
