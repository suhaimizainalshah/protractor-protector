/* The evidence page: the screenshot plus a strip with the student's name, the task, the angle, the page and the time. */
const $ = s => document.querySelector(s);
if (new URLSearchParams(location.search).get("help")) { $("#ev").hidden = true; $("#help").hidden = false; $("#h").textContent = "Protractor Protector can’t run on this page"; const why = new URLSearchParams(location.search).get("why"); if (why) $("#why").textContent = "Chrome said: " + why; }
else chrome.storage.session.get("shot").then(({ shot }) => {
  if (!shot) { $("#sum").textContent = "No screenshot found. Take one from the protractor’s toolbar."; return; }
  const img = new Image(); img.onload = () => render(); img.src = shot.img;
  try { $("#name").value = localStorage.getItem("pp-name") || ""; } catch {}
  const when = new Date(shot.at), host = (() => { try { return new URL(shot.url).hostname; } catch { return ""; } })();
  const angleText = shot.bearing ? `bearing ${shot.bearing}° (back bearing ${shot.backBearing}°)` : shot.angle ? `${shot.angle}°${shot.reflex ? ` (reflex ${shot.reflex}°)` : ""}` : "not measured";
  $("#sum").textContent = `${shot.bearing ? "Bearing" : "Angle"} measured: ${angleText} · ${shot.mode === "half" ? "half" : "full"} protractor, turned ${shot.rotation}° · ${host} · ${when.toLocaleString()}`;
  function render() {
    const c = $("#c"), x = c.getContext("2d"), W = img.naturalWidth, strip = Math.round(Math.max(110, W * .075)); c.width = W; c.height = img.naturalHeight + strip;
    x.drawImage(img, 0, 0); x.fillStyle = "#ffffff"; x.fillRect(0, img.naturalHeight, W, strip); x.fillStyle = "#1f4fd1"; x.fillRect(0, img.naturalHeight, W, 6);
    const f = Math.round(strip * .2), y0 = img.naturalHeight + strip * .36, pad = Math.round(strip * .3); x.textBaseline = "middle";
    x.fillStyle = "#16181d"; x.font = `800 ${Math.round(f * 1.5)}px system-ui, sans-serif`; x.fillText(`${shot.bearing ? "Bearing" : "Angle"}: ${angleText}`, pad, y0);
    x.font = `600 ${f}px system-ui, sans-serif`; x.fillStyle = "#33363c"; const name = $("#name").value.trim(), task = $("#task").value.trim();
    x.fillText([name && `Student: ${name}`, task].filter(Boolean).join("   ·   ") || "Add a name and task above", pad, y0 + f * 1.7);
    x.textAlign = "right"; x.fillStyle = "#5a6272"; x.fillText(`${host} · ${when.toLocaleString()}`, W - pad, y0); x.fillText("Measured with Protractor Protector", W - pad, y0 + f * 1.7); x.textAlign = "left";
  }
  for (const id of ["#name", "#task"]) $(id).oninput = () => { render(); try { localStorage.setItem("pp-name", $("#name").value); } catch {} };
  const fileName = () => `angle-${(shot.angle || "measurement").toString().replace(".", "_")}-${($("#name").value.trim() || "student").replace(/[^\w-]+/g, "-")}-${when.toISOString().slice(0, 10)}.png`;
  $("#dl").onclick = () => { $("#c").toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fileName(); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); $("#st").textContent = "Downloaded"; }); };
  $("#copy").onclick = () => $("#c").toBlob(async b => { try { await navigator.clipboard.write([new ClipboardItem({ "image/png": b })]); $("#st").textContent = "Copied: paste it into your work or Google Classroom"; } catch { $("#st").textContent = "Couldn’t copy here: use Download instead"; } });
});
