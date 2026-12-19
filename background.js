/* Protractor Protector: shows the overlay on the current page and takes screenshots of measurements.
   It runs only on the tab where you open it (activeTab): no access to other sites, nothing sent anywhere. */
async function tabNow() { return (await chrome.tabs.query({ active: true, lastFocusedWindow: true }))[0]; }
// Chrome doesn't always tell an activeTab extension the tab's address, so the protractor is simply tried:
// only if Chrome refuses (its own pages, the Web Store, its PDF viewer) does the help page open
async function send(tab, cmd, arg) {
  if (!tab?.id) return;
  try { await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["overlay.js"] }); } // safe to repeat: the overlay starts once
  catch (e) { return chrome.tabs.create({ url: chrome.runtime.getURL("shot.html?help=1&why=" + encodeURIComponent(String(e.message || e).slice(0, 160))) }); }
  return chrome.tabs.sendMessage(tab.id, { cmd, arg }).catch(() => {});
}
chrome.action.onClicked.addListener(tab => send(tab, "toggle"));
chrome.commands.onCommand.addListener(async c => { if (c === "toggle-protractor") send(await tabNow(), "toggle"); });
chrome.runtime.onInstalled.addListener(() => chrome.contextMenus.removeAll(() => {
  chrome.contextMenus.create({ id: "full", title: "Show the full protractor (360°)", contexts: ["page", "image", "action"] });
  chrome.contextMenus.create({ id: "half", title: "Show the half protractor (0 to 180°)", contexts: ["page", "image", "action"] });
  chrome.contextMenus.create({ id: "bearing", title: "Show the protractor in bearing mode", contexts: ["page", "image", "action"] });
}));
chrome.contextMenus.onClicked.addListener((i, tab) => i.menuItemId === "bearing" ? send(tab, "bearing") : send(tab, "mode", i.menuItemId));

/* screenshots: the page with the protractor and the reading, then an evidence page to add a name and download */
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (m.type !== "shot") return;
  if (!sender.tab || sender.tab.windowId == null) { reply({ error: "No tab to capture." }); return; }
  chrome.tabs.captureVisibleTab(sender.tab.windowId, { format: "png" }).then(async img => {
    await chrome.storage.session.set({ shot: { img, ...m.meta, url: sender.tab.url, title: sender.tab.title, at: Date.now() } });
    chrome.tabs.create({ url: chrome.runtime.getURL("shot.html") }); reply({ ok: true });
  }).catch(e => reply({ error: String(e.message || e) }));
  return true;
});

/* the address bar: angle, angle half, angle full, angle 45, angle rotate 30, angle shot, angle off */
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const CMDS = [["half", "Half protractor, 0 to 180°"], ["full", "Full protractor, 360°"], ["bearing", "Bearing mode: 0° is north, clockwise"], ["45", "Set the arms 45° apart (any number works)"], ["rotate 30", "Rotate the protractor by 30°"], ["shot", "Screenshot your measurement"], ["off", "Hide the protractor"]];
chrome.omnibox.setDefaultSuggestion({ description: "Protractor Protector: press Enter to show the protractor, or type <match>half</match>, <match>45</match>, <match>rotate 30</match> or <match>shot</match>" });
chrome.omnibox.onInputChanged.addListener((text, suggest) => { const t = text.trim().toLowerCase(); suggest(CMDS.filter(([c]) => !t || c.startsWith(t.split(" ")[0]) || (/^\d/.test(t) && c === "45")).map(([c, d]) => ({ content: /^\d/.test(t) && c === "45" ? t : c, description: `<match>angle ${esc(/^\d/.test(t) && c === "45" ? t : c)}</match>  <dim>${esc(d)}</dim>` }))); });
chrome.omnibox.onInputEntered.addListener(async text => {
  const t = text.trim().toLowerCase(), tab = await tabNow(); let m;
  if (!t) return send(tab, "show");
  if (/^(half|semi|180)$/.test(t)) return send(tab, "mode", "half");
  if (/^(full|circle|360)$/.test(t)) return send(tab, "mode", "full");
  if (/^(bearing|bearings|compass)$/.test(t)) return send(tab, "bearing");
  if ((m = t.match(/^rotate\s+(-?\d+(?:\.\d+)?)/))) return send(tab, "rotate", +m[1]);
  if ((m = t.match(/^(-?\d+(?:\.\d+)?)\s*°?$/))) return send(tab, "angle", +m[1]);
  if (/^(shot|screenshot|capture)$/.test(t)) return send(tab, "shot");
  if (/^(off|close|hide)$/.test(t)) return send(tab, "close");
  send(tab, "show");
});
