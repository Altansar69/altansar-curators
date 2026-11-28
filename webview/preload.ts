// @ts-nocheck
// Expanded Steam Curator reviews for Altansar on store pages.
import * as MILLENNIUM from "millennium";

// Calls a backend function with object-style arguments; Starlight exposes
// them as positional ffi calls on `backend`.
const callBackend = (name: string) => {
  const legacy = typeof MILLENNIUM.callable === "function" ? MILLENNIUM.callable(name) : null;
  return (args?: Record<string, unknown>) => {
    const ffi = typeof backend !== "undefined" ? (backend as any)[name] : undefined;
    // Starlight may hand back the Lua JSON already decoded: keep returning text,
    // since every caller does JSON.parse on the result
    const asText = (value: unknown) => (typeof value === "string" ? value : JSON.stringify(value));
    if (typeof ffi === "function") return Promise.resolve(ffi(...(args ? Object.values(args) : []))).then(asText);
    return Promise.resolve(legacy(args || {})).then(asText);
  };
};


  const STORE = "https://store.steampowered.com";
  const ALTANSAR_STEAM_ID = "76561198257327292";
  const PANEL_ID = "altansar-curator-reviews";
  const SOURCE = ".steam_curators_block.block.responsive_apppage_reviewblock";
  const statuses = ["not_recommended", "recommended", "informational"];
  const translations = {
    english: {
      title: "Steam Curator Reviews",
      by: "By {name}",
      unknown: "Unknown curator",
      empty: "No review available.",
      informational: "Informational",
      recommended: "Recommended",
      not_recommended: "Not recommended"
    },
    french: {
      title: "Critiques des curateurs Steam",
      by: "Par {name}",
      unknown: "Curateur inconnu",
      empty: "Pas de critique disponible.",
      informational: "À titre d’information",
      recommended: "Recommandé",
      not_recommended: "Non recommandé"
    },
    german: {
      title: "Steam-Kuratorrezensionen",
      by: "Von {name}",
      unknown: "Unbekannter Kurator",
      empty: "Keine Rezension verfügbar.",
      informational: "Informativ",
      recommended: "Empfohlen",
      not_recommended: "Nicht empfohlen"
    },
    spanish: {
      title: "Reseñas de mentores de Steam",
      by: "Por {name}",
      unknown: "Mentor desconocido",
      empty: "No hay reseña disponible.",
      informational: "Informativo",
      recommended: "Recomendado",
      not_recommended: "No recomendado"
    },
    latam: {
      title: "Reseñas de mentores de Steam",
      by: "Por {name}",
      unknown: "Mentor desconocido",
      empty: "No hay una reseña disponible.",
      informational: "Informativo",
      recommended: "Recomendado",
      not_recommended: "No recomendado"
    },
    italian: {
      title: "Recensioni dei curatori di Steam",
      by: "Di {name}",
      unknown: "Curatore sconosciuto",
      empty: "Nessuna recensione disponibile.",
      informational: "Informativo",
      recommended: "Consigliato",
      not_recommended: "Non consigliato"
    },
    portuguese: {
      title: "Análises de curadores do Steam",
      by: "Por {name}",
      unknown: "Curador desconhecido",
      empty: "Não há nenhuma análise disponível.",
      informational: "Informativo",
      recommended: "Recomendado",
      not_recommended: "Não recomendado"
    },
    brazilian: {
      title: "Análises de curadores do Steam",
      by: "Por {name}",
      unknown: "Curador desconhecido",
      empty: "Nenhuma análise disponível.",
      informational: "Informativo",
      recommended: "Recomendado",
      not_recommended: "Não recomendado"
    },
    russian: {
      title: "Обзоры кураторов Steam",
      by: "Автор: {name}",
      unknown: "Неизвестный куратор",
      empty: "Обзор недоступен.",
      informational: "Информационный",
      recommended: "Рекомендует",
      not_recommended: "Не рекомендует"
    },
    polish: {
      title: "Recenzje kuratorów Steam",
      by: "Autor: {name}",
      unknown: "Nieznany kurator",
      empty: "Brak recenzji.",
      informational: "Informacyjna",
      recommended: "Poleca",
      not_recommended: "Nie poleca"
    },
    dutch: {
      title: "Recensies van Steam-curators",
      by: "Door {name}",
      unknown: "Onbekende curator",
      empty: "Geen recensie beschikbaar.",
      informational: "Informatief",
      recommended: "Aanbevolen",
      not_recommended: "Niet aanbevolen"
    },
    danish: {
      title: "Anmeldelser fra Steam-kuratorer",
      by: "Af {name}",
      unknown: "Ukendt kurator",
      empty: "Ingen anmeldelse tilgængelig.",
      informational: "Informativ",
      recommended: "Anbefalet",
      not_recommended: "Ikke anbefalet"
    },
    swedish: {
      title: "Recensioner från Steam-kuratorer",
      by: "Av {name}",
      unknown: "Okänd kurator",
      empty: "Ingen recension tillgänglig.",
      informational: "Informativ",
      recommended: "Rekommenderas",
      not_recommended: "Rekommenderas inte"
    },
    norwegian: {
      title: "Anmeldelser fra Steam-kuratorer",
      by: "Av {name}",
      unknown: "Ukjent kurator",
      empty: "Ingen anmeldelse tilgjengelig.",
      informational: "Informativ",
      recommended: "Anbefalt",
      not_recommended: "Ikke anbefalt"
    },
    finnish: {
      title: "Steam-kuraattorien arvostelut",
      by: "Kirjoittaja: {name}",
      unknown: "Tuntematon kuraattori",
      empty: "Arvostelua ei ole saatavilla.",
      informational: "Tiedoksi",
      recommended: "Suositeltu",
      not_recommended: "Ei suositella"
    },
    czech: {
      title: "Recenze kurátorů služby Steam",
      by: "Autor: {name}",
      unknown: "Neznámý kurátor",
      empty: "Recenze není k dispozici.",
      informational: "Informativní",
      recommended: "Doporučuje",
      not_recommended: "Nedoporučuje"
    },
    hungarian: {
      title: "Steam kurátori értékelések",
      by: "Írta: {name}",
      unknown: "Ismeretlen kurátor",
      empty: "Nincs elérhető értékelés.",
      informational: "Tájékoztató",
      recommended: "Ajánlott",
      not_recommended: "Nem ajánlott"
    },
    romanian: {
      title: "Recenzii de la curatorii Steam",
      by: "De {name}",
      unknown: "Curator necunoscut",
      empty: "Nu există nicio recenzie disponibilă.",
      informational: "Informativ",
      recommended: "Recomandat",
      not_recommended: "Nerecomandat"
    },
    bulgarian: {
      title: "Рецензии от Steam куратори",
      by: "От {name}",
      unknown: "Неизвестен куратор",
      empty: "Няма налична рецензия.",
      informational: "Информативно",
      recommended: "Препоръчва се",
      not_recommended: "Не се препоръчва"
    },
    greek: {
      title: "Κριτικές επιμελητών Steam",
      by: "Από {name}",
      unknown: "Άγνωστος επιμελητής",
      empty: "Δεν υπάρχει διαθέσιμη κριτική.",
      informational: "Ενημερωτικό",
      recommended: "Προτείνεται",
      not_recommended: "Δεν προτείνεται"
    },
    turkish: {
      title: "Steam küratör incelemeleri",
      by: "Yazan: {name}",
      unknown: "Bilinmeyen küratör",
      empty: "İnceleme mevcut değil.",
      informational: "Bilgilendirici",
      recommended: "Öneriliyor",
      not_recommended: "Önerilmiyor"
    },
    ukrainian: {
      title: "Огляди кураторів Steam",
      by: "Автор: {name}",
      unknown: "Невідомий куратор",
      empty: "Огляд недоступний.",
      informational: "Інформаційний",
      recommended: "Рекомендує",
      not_recommended: "Не рекомендує"
    },
    japanese: {
      title: "Steamキュレーターのレビュー",
      by: "投稿者：{name}",
      unknown: "不明なキュレーター",
      empty: "レビューはありません。",
      informational: "情報提供",
      recommended: "おすすめ",
      not_recommended: "おすすめしない"
    },
    koreana: {
      title: "Steam 큐레이터 평가",
      by: "작성자: {name}",
      unknown: "알 수 없는 큐레이터",
      empty: "이용 가능한 평가가 없습니다.",
      informational: "정보 제공",
      recommended: "추천",
      not_recommended: "비추천"
    },
    schinese: {
      title: "Steam 鉴赏家评测",
      by: "作者：{name}",
      unknown: "未知鉴赏家",
      empty: "暂无评测。",
      informational: "仅供参考",
      recommended: "推荐",
      not_recommended: "不推荐"
    },
    tchinese: {
      title: "Steam 鑑賞家評論",
      by: "作者：{name}",
      unknown: "未知鑑賞家",
      empty: "暫無評論。",
      informational: "僅供參考",
      recommended: "推薦",
      not_recommended: "不推薦"
    },
    thai: {
      title: "บทวิจารณ์จากผู้แนะนำบน Steam",
      by: "โดย {name}",
      unknown: "ไม่ทราบชื่อผู้แนะนำ",
      empty: "ไม่มีบทวิจารณ์",
      informational: "ให้ข้อมูล",
      recommended: "แนะนำ",
      not_recommended: "ไม่แนะนำ"
    },
    vietnamese: {
      title: "Đánh giá của thẩm định viên Steam",
      by: "Bởi {name}",
      unknown: "Thẩm định viên không rõ tên",
      empty: "Không có bài đánh giá.",
      informational: "Cung cấp thông tin",
      recommended: "Khuyên dùng",
      not_recommended: "Không khuyên dùng"
    },
    indonesian: {
      title: "Ulasan Kurator Steam",
      by: "Oleh {name}",
      unknown: "Kurator tidak dikenal",
      empty: "Tidak ada ulasan.",
      informational: "Informatif",
      recommended: "Direkomendasikan",
      not_recommended: "Tidak direkomendasikan"
    }
  };
  const ISO_LANGS = {
    en: "english",
    fr: "french",
    de: "german",
    es: "spanish",
    "es-419": "latam",
    it: "italian",
    pt: "portuguese",
    "pt-br": "brazilian",
    ru: "russian",
    pl: "polish",
    nl: "dutch",
    da: "danish",
    sv: "swedish",
    no: "norwegian",
    nb: "norwegian",
    nn: "norwegian",
    fi: "finnish",
    cs: "czech",
    hu: "hungarian",
    ro: "romanian",
    bg: "bulgarian",
    el: "greek",
    tr: "turkish",
    uk: "ukrainian",
    ja: "japanese",
    ko: "koreana",
    zh: "schinese",
    "zh-cn": "schinese",
    "zh-sg": "schinese",
    "zh-hans": "schinese",
    "zh-tw": "tchinese",
    "zh-hk": "tchinese",
    "zh-hant": "tchinese",
    th: "thai",
    vi: "vietnamese",
    id: "indonesian"
  };
  function resolveLanguage(value) {
    if (typeof value !== "string")
      return;
    const code = value.trim().toLowerCase().replace(/_/g, "-");
    if (Object.hasOwn(translations, code))
      return code;
    if (Object.hasOwn(ISO_LANGS, code))
      return ISO_LANGS[code];
    if (code.startsWith("es-") && code !== "es-es")
      return "latam";
    const base = code.split("-")[0];
    if (Object.hasOwn(ISO_LANGS, base))
      return ISO_LANGS[base];
  }
  function language() {
    const candidates = [];
    const cookie = document.cookie.match(/(?:^|;\s*)Steam_Language=([^;]+)/);
    if (cookie) {
      try {
        candidates.push(decodeURIComponent(cookie[1]));
      } catch {}
    }
    try {
      candidates.push(globalThis.SteamClient?.Settings?.GetLanguage?.());
    } catch {}
    candidates.push(document.documentElement.lang, ...navigator.languages ?? [], navigator.language);
    for (const value of candidates) {
      const supported = resolveLanguage(value);
      if (supported)
        return supported;
    }
    return "english";
  }
  function quote(text, language) {
    if (language === "french")
      return `« ${text} »`;
    if (["japanese", "tchinese"].includes(language))
      return `「${text}」`;
    return `“${text}”`;
  }
  // The Starlight webkit script may not see the page's own globals (g_steamID),
  // so also read the logged-in account from the store's application config.
  function pageSteamId() {
    try {
      if (window.g_steamID) return String(window.g_steamID);
    } catch {}
    try {
      const raw = document.getElementById("application_config")?.getAttribute("data-userinfo");
      const info = raw ? JSON.parse(raw) : null;
      if (info?.steamid) return String(info.steamid);
    } catch {}
    return "";
  }
  function isAltansar() {
    const steamId = pageSteamId();
    if (steamId)
      return steamId === ALTANSAR_STEAM_ID;
    const avatar = document.querySelector("a#global_actions_avatar");
    return avatar?.href.replace(/\/$/, "") === `https://steamcommunity.com/profiles/${ALTANSAR_STEAM_ID}`;
  }
  function curatorLink(anchor) {
    if (!anchor.hasAttribute("href"))
      return;
    try {
      const url = new URL(anchor.href, STORE);
      if (url.origin === STORE && /^\/curator\/\d+(?:[-/]|$)/.test(url.pathname))
        return url;
    } catch {
      return;
    }
  }
  function curatorName(link, avatar, fallback) {
    const slug = link.pathname.match(/^\/curator\/\d+-([^/]+)/)?.[1];
    if (avatar?.alt.trim())
      return avatar.alt.trim();
    if (!slug)
      return fallback;
    try {
      return decodeURIComponent(slug).replace(/-/g, " ").trim() || fallback;
    } catch {
      return fallback;
    }
  }
  function directText(element) {
    return Array.from(element?.childNodes ?? []).filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent?.trim()).filter(Boolean).join(" ");
  }
  function tooltipText(value) {
    return (value ?? "").trim().replace(/^[\s\S]*?\s+[–—-]\s+/, "").replace(/^["“«]\s*([\s\S]*?)\s*["”»]$/, "$1");
  }
  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className)
      element.className = className;
    if (text)
      element.textContent = text;
    return element;
  }
  function buildPanel(source) {
    const locale = language();
    const copy = translations[locale];
    const panel = node("section", "referring_curator_ctn");
    panel.id = PANEL_ID;
    const content = node("div", "page_content");
    const list = node("div", "referring_curator_list");
    content.append(node("h2", undefined, copy.title), list);
    panel.append(content);
    const seen = new Set;
    const anchors = [
      ...source.querySelectorAll(".steam_curator_selected .steam_curator_icon.medium a"),
      ...source.querySelectorAll(".steam_curators_grid .steam_curator_icon.small a")
    ];
    for (const anchor of anchors) {
      const link = curatorLink(anchor);
      if (!link)
        continue;
      const curatorId = link.pathname.split("/")[2].split("-")[0];
      if (seen.has(curatorId))
        continue;
      seen.add(curatorId);
      const selected = anchor.closest(".steam_curator_selected");
      const recommendation = selected?.querySelector(".steam_curator_recommendation") ?? null;
      const icon = anchor.querySelector(".steam_curator_recommendation_icon");
      const status = statuses.find((value) => recommendation?.querySelector(`.${value}`) || icon?.classList.contains(value)) ?? "informational";
      const review = directText(recommendation) || tooltipText(anchor.getAttribute("data-tooltip-text") ?? anchor.parentElement?.getAttribute("data-tooltip-text"));
      const date = selected?.querySelector(".curator_review_date")?.textContent?.trim();
      const originalAvatar = anchor.querySelector("img");
      const card = node("div", "referring_curator");
      const detail = node("div", "curator_detail_right_ctn no_video");
      const blurb = node("div", "blurb");
      const info = node("div", "curator_info_ctn");
      const attribution = node("div", "referringSteamCurator");
      const [beforeName, afterName] = copy.by.split("{name}");
      const profile = node("a", undefined, curatorName(link, originalAvatar, copy.unknown));
      profile.href = link.href;
      attribution.append(beforeName, profile, afterName);
      if (date)
        attribution.append(node("span", "curator_review_date", date));
      info.append(node("span", `review_title color_${status}`, copy[status]), attribution);
      if (originalAvatar?.src) {
        const avatar = node("div", "avatar");
        const image = node("img");
        image.src = originalAvatar.src;
        image.alt = "";
        avatar.append(image);
        blurb.append(avatar);
      }
      blurb.append(info, node("p", undefined, review ? quote(review, locale) : copy.empty));
      detail.append(blurb);
      card.append(detail);
      list.append(card);
    }
    if (seen.size)
      return panel;
  }
  function isGamePage() {
    const { origin, pathname, search } = window.location;
    return origin === STORE && /^\/app\/\d+(?:\/|$)/.test(pathname) && !new URLSearchParams(search).has("curator_clanid");
  }
  let hideOriginal = false;
  let originalSection = null;
  function toggleOriginal(source, hidden) {
    const className = "altansar-hide-original-curators";
    if (originalSection && originalSection !== source)
      originalSection.classList.remove(className);
    originalSection = source;
    if (!source)
      return;
    if (source.classList.contains(className) !== hidden)
      source.classList.toggle(className, hidden);
  }
  function render() {
    const previous = document.getElementById(PANEL_ID);
    const source = document.querySelector(SOURCE);
    const purchase = document.querySelector("#game_area_purchase");
    if (!isGamePage() || !isAltansar() || !source) {
      toggleOriginal(null, false);
      previous?.remove();
      return;
    }
    const anchor = purchase ?? source;
    const panel = buildPanel(source);
    toggleOriginal(source, Boolean(panel) && hideOriginal);
    if (!panel) {
      previous?.remove();
    } else if (previous?.nextElementSibling !== anchor || !previous.isEqualNode(panel)) {
      previous?.remove();
      anchor.before(panel);
    }
  }
  function main() {
    if (!isGamePage() || !document.documentElement)
      return;
    const style = node("style", undefined, ".altansar-hide-original-curators { display: none !important; }");
    (document.head ?? document.documentElement).append(style);
    let scheduled = false;
    const observer = new MutationObserver(() => {
      if (scheduled)
        return;
      scheduled = true;
      window.requestAnimationFrame(() => {
        scheduled = false;
        render();
      });
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["class", "href", "src", "data-tooltip-text", "lang"]
    });
    render();
  }
  async function refreshSettings(getSettings) {
    if (!isGamePage() || !isAltansar())
      return;
    try {
      const result = JSON.parse(await getSettings());
      if (result.success && hideOriginal !== result.hideOriginal) {
        hideOriginal = result.hideOriginal;
        render();
      }
    } catch (error) {
      console.warn("[Steam Curator Enhanced]", error);
    }
  }
export default async function start(): Promise<void> {
  if (isGamePage()) {
    main();
    const getSettings = callBackend("GetSettings");
    let pending = false;
    const update = async () => {
      if (pending)
        return;
      pending = true;
      try {
        await refreshSettings(getSettings);
      } finally {
        pending = false;
      }
    };
    update();
    const timer = window.setInterval(update, 2500);
    window.addEventListener("pagehide", () => window.clearInterval(timer), { once: true });
  }
}
