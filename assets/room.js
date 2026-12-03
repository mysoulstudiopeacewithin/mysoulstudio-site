/* Soul Studio™ · The Room (v4) · shared script
   Theme follows the day (dawn 05:00–17:59, dusk otherwise; ?t=dawn|dusk to preview).
   Capture: every box posts {contact, what, page} to the Soul Studio sign-ups Google Form and keeps a local copy. */
(function(){
  const q = new URLSearchParams(location.search), h = new Date().getHours();
  document.documentElement.dataset.theme = q.get("t") === "dawn" || q.get("t") === "dusk" ? q.get("t") : (h >= 5 && h < 18 ? "dawn" : "dusk");
})();

const SS = {
  form: "https://docs.google.com/forms/d/e/1FAIpQLSfQG_y69epiTElD9pdb3fNTfXtnhi4jZiSqM4dcA120RqofBg/formResponse",
  f: { contact: "entry.1004507922", what: "entry.603518015", page: "entry.282333094" }
};

function ssCollect(contact, what){
  const page = location.pathname.split("/").pop() || "index.html";
  try{ const l = JSON.parse(localStorage.getItem("ss_captures") || "[]"); l.push({contact, what, page, t: new Date().toISOString()});
       localStorage.setItem("ss_captures", JSON.stringify(l.slice(-50))); }catch(e){}
  try{ const b = new URLSearchParams(); b.append(SS.f.contact, contact || ""); b.append(SS.f.what, what); b.append(SS.f.page, page);
       fetch(SS.form, {method: "POST", mode: "no-cors", body: b}).catch(()=>{}); }catch(e){}
}

/* WhatsApp number: digits only, 10 digits → +91 */
function ssPhone(v){
  const d = (v || "").replace(/[^\d+]/g, ""), digits = d.replace(/\D/g, "");
  if(digits.length < 10 || digits.length > 13) return null;
  if(digits.length === 10) return "+91" + digits;
  return "+" + digits;
}

const SS_CRISIS = /(suicid|kill myself|killing myself|end my life|ending my life|self[\s-]?harm|hurt myself|harm myself|want to die|don'?t want to live|no reason to live)/i;
const SS_HELP = "Thank you for telling us. Please talk to someone now: Tele-MANAS is free and confidential, any time. Call 14416.";

/* A capture box: one field, one button, one fine-print line */
function ssCapture(el, what, opts = {}){
  const btn = opts.btn || "Send me the practice";
  el.innerHTML = `<form class="cap-form" novalidate>
      <input class="field" type="tel" inputmode="tel" autocomplete="tel" placeholder="Your WhatsApp number" aria-label="Your WhatsApp number">
      <button class="btn" type="submit">${btn}</button>
      <span class="fine">${opts.fine || "One message a week. Reply STOP to leave."}</span>
      <span class="err" role="alert" aria-live="polite"></span>
    </form>`;
  const f = el.querySelector("form");
  f.onsubmit = e => { e.preventDefault();
    const n = ssPhone(f.querySelector("input").value);
    if(!n){ f.querySelector(".err").textContent = "Enter a WhatsApp number with at least 10 digits."; f.querySelector("input").focus(); return; }
    ssCollect(n, typeof what === "function" ? what() : what);
    el.innerHTML = `<p class="done">${opts.done || "Received. We will message you on WhatsApp this week."}<br><span>Peace Within</span></p>`;
  };
}
