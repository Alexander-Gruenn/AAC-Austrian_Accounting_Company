"use strict";

(() => {
  const preferenceName = "aac_cookie_choice";
  const statisticName = "aac_stat";
  const day = 86400;
  const cookiePath = new URL(".", document.currentScript.src).pathname;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  const main = document.querySelector("main");
  const footer = document.querySelector("footer .wrap");

  function readCookie(name) {
    const prefix = name + "=";
    return document.cookie.split("; ").find(cookie => cookie.startsWith(prefix))?.slice(prefix.length);
  }

  function writeCookie(name, value, maxAge) {
    document.cookie = name + "=" + value + "; Max-Age=" + maxAge + "; Path=" + cookiePath + "; SameSite=Lax" + secure;
  }

  function pageViews() {
    const value = Number(readCookie(statisticName));
    return Number.isSafeInteger(value) && value >= 0 ? value : 0;
  }

  main.insertAdjacentHTML("beforebegin", `
    <section class="wrap cookie-banner" aria-labelledby="cookie-heading" hidden>
      <h2 id="cookie-heading" tabindex="-1">Cookie-Einstellungen</h2>
      <p>Mit deiner Zustimmung zählen wir Seitenaufrufe in diesem Browser. Du kannst deine Auswahl jederzeit ändern.</p>
      <p id="cookie-statistic" hidden></p>
      <div class="order-actions">
        <button id="cookie-decline" type="button">Nur notwendige Cookies</button>
        <button id="cookie-accept" type="button">Statistik erlauben</button>
      </div>
    </section>
  `);
  footer.insertAdjacentHTML("beforeend", '<button class="cookie-settings" type="button">Cookie-Einstellungen</button>');

  const banner = document.querySelector(".cookie-banner");
  const settings = footer.querySelector(".cookie-settings");
  const statistic = document.getElementById("cookie-statistic");
  let choice = readCookie(preferenceName);
  let counted = false;
  let openedFromSettings = false;

  function countVisit() {
    if (counted) return;
    writeCookie(statisticName, Math.min(pageViews() + 1, Number.MAX_SAFE_INTEGER), 30 * day);
    counted = true;
  }

  function choose(allowStatistics) {
    choice = allowStatistics ? "statistics" : "necessary";
    writeCookie(preferenceName, choice, 180 * day);
    if (allowStatistics) {
      countVisit();
    } else {
      writeCookie(statisticName, "", 0);
      counted = false;
    }
    banner.hidden = true;
    if (openedFromSettings) settings.focus();
    else main.focus({preventScroll: true});
    openedFromSettings = false;
  }

  if (choice === "statistics") countVisit();
  else if (readCookie(statisticName) !== undefined) writeCookie(statisticName, "", 0);
  banner.hidden = choice === "statistics" || choice === "necessary";

  document.getElementById("cookie-decline").addEventListener("click", () => choose(false));
  document.getElementById("cookie-accept").addEventListener("click", () => choose(true));
  settings.addEventListener("click", () => {
    openedFromSettings = true;
    statistic.hidden = choice !== "statistics";
    statistic.textContent = "Seitenaufrufe in diesem Browser: " + pageViews();
    banner.hidden = false;
    document.getElementById("cookie-heading").focus();
  });
})();
