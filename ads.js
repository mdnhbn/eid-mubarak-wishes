// ads.js — Adsterra banner only. No popunder, interstitial, social bar, or autotag.
function placeDynamicBannerAd(placeholderId, adHtmlString) {
  const placeholder = document.getElementById(placeholderId);
  if (!placeholder) return;
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = adHtmlString;
  while (tempDiv.firstChild) placeholder.appendChild(tempDiv.firstChild);
  Array.from(placeholder.getElementsByTagName('script')).forEach(oldScript => {
    const newScript = document.createElement('script');
    Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
    if (oldScript.innerHTML) newScript.text = oldScript.innerHTML;
    oldScript.parentNode.replaceChild(newScript, oldScript);
  });
}
const adsterraBannerHtml = `
  <script type="text/javascript">
    atOptions = { 'key': '083daa680b95934e474dba6b9a43263b', 'format': 'iframe', 'height': 60, 'width': 468, 'params': {} };
  <\/script>
  <script type="text/javascript" src="//genuinelyunacceptableweep.com/083daa680b95934e474dba6b9a43263b/invoke.js"><\/script>
`;
document.addEventListener('DOMContentLoaded', function () {
  placeDynamicBannerAd('adsterraAd1Placeholder', adsterraBannerHtml);
});
