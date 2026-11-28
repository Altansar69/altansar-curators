// @ts-nocheck
// Steam Curator Enhanced settings panel (runs in Steam's SharedJSContext).
import * as MILLENNIUM from "millennium";
import * as React from "react";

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


  const pluginName = "altansar-curators";
  const title = "Steam Curator Enhanced — Altansar";
  const api = MILLENNIUM;
  const call = callBackend;
  const getSettings = call("GetSettings");
  const saveSettings = call("SaveSettings");
  const labels = {
  "english": "Hide the original Steam section",
  "french": "Masquer la section Steam d’origine",
  "german": "Ursprünglichen Steam-Abschnitt ausblenden",
  "spanish": "Ocultar la sección original de Steam",
  "latam": "Ocultar la sección original de Steam",
  "italian": "Nascondi la sezione originale di Steam",
  "portuguese": "Ocultar a secção original do Steam",
  "brazilian": "Ocultar a seção original do Steam",
  "russian": "Скрыть исходный раздел Steam",
  "polish": "Ukryj oryginalną sekcję Steam",
  "dutch": "Oorspronkelijke Steam-sectie verbergen",
  "danish": "Skjul den oprindelige Steam-sektion",
  "swedish": "Dölj det ursprungliga Steam-avsnittet",
  "norwegian": "Skjul den opprinnelige Steam-delen",
  "finnish": "Piilota Steamin alkuperäinen osio",
  "czech": "Skrýt původní sekci Steamu",
  "hungarian": "Eredeti Steam-szakasz elrejtése",
  "romanian": "Ascunde secțiunea originală Steam",
  "bulgarian": "Скриване на оригиналния раздел на Steam",
  "greek": "Απόκρυψη της αρχικής ενότητας Steam",
  "turkish": "Orijinal Steam bölümünü gizle",
  "ukrainian": "Приховати початковий розділ Steam",
  "japanese": "元のSteamセクションを非表示",
  "koreana": "기존 Steam 섹션 숨기기",
  "schinese": "隐藏 Steam 原有版块",
  "tchinese": "隱藏 Steam 原有區塊",
  "thai": "ซ่อนส่วนเดิมของ Steam",
  "vietnamese": "Ẩn mục gốc của Steam",
  "indonesian": "Sembunyikan bagian asli Steam"
};

  const ISO_LANGS = {
    "en": "english",
    "fr": "french",
    "de": "german",
    "es": "spanish",
    "es-419": "latam",
    "it": "italian",
    "pt": "portuguese",
    "pt-br": "brazilian",
    "ru": "russian",
    "pl": "polish",
    "nl": "dutch",
    "da": "danish",
    "sv": "swedish",
    "no": "norwegian",
    "nb": "norwegian",
    "nn": "norwegian",
    "fi": "finnish",
    "cs": "czech",
    "hu": "hungarian",
    "ro": "romanian",
    "bg": "bulgarian",
    "el": "greek",
    "tr": "turkish",
    "uk": "ukrainian",
    "ja": "japanese",
    "ko": "koreana",
    "zh": "schinese",
    "zh-cn": "schinese",
    "zh-sg": "schinese",
    "zh-hans": "schinese",
    "zh-tw": "tchinese",
    "zh-hk": "tchinese",
    "zh-hant": "tchinese",
    "th": "thai",
    "vi": "vietnamese",
    "id": "indonesian"
  };

  function resolveLanguage(value) {
    if (typeof value !== "string") return;
    const code = value.trim().toLowerCase().replace(/_/g, "-");
    if (Object.hasOwn(labels, code)) return code;
    if (Object.hasOwn(ISO_LANGS, code)) return ISO_LANGS[code];
    if (code.startsWith("es-") && code !== "es-es") return "latam";
    const base = code.split("-")[0];
    if (Object.hasOwn(ISO_LANGS, base)) return ISO_LANGS[base];
  }

  function language() {
    const candidates = [];
    const cookie = document.cookie.match(/(?:^|;\s*)Steam_Language=([^;]+)/);
    if (cookie) {
      try { candidates.push(decodeURIComponent(cookie[1])); } catch {}
    }
    try { candidates.push(globalThis.SteamClient?.Settings?.GetLanguage?.()); } catch {}
    candidates.push(document.documentElement.lang, ...(navigator.languages ?? []), navigator.language);
    for (const value of candidates) {
      const supported = resolveLanguage(value);
      if (supported) return supported;
    }
    return "english";
  }

  function Settings() {
    const [hidden, setHidden] = React.useState(false);
    const [busy, setBusy] = React.useState(true);
    const [error, setError] = React.useState("");
    const label = labels[language()];

    React.useEffect(() => {
      let active = true;
      getSettings().then((raw) => {
        const result = JSON.parse(raw);
        if (active) setHidden(result.hideOriginal === true);
      }).catch((reason) => {
        if (active) setError(String(reason));
      }).finally(() => {
        if (active) setBusy(false);
      });
      return () => { active = false; };
    }, []);

    async function change(event) {
      const value = event.target.checked;
      setBusy(true);
      setError("");
      try {
        const result = JSON.parse(await saveSettings({ hide_original_value: value }));
        if (!result.success) throw new Error(result.error);
        setHidden(value);
      } catch (reason) {
        setError(String(reason));
      } finally {
        setBusy(false);
      }
    }

    return React.createElement("div", null,
      React.createElement("label", { style: { display: "flex", alignItems: "center", gap: "8px" } },
        React.createElement("input", { type: "checkbox", checked: hidden, disabled: busy, onChange: change }),
        label
      ),
      error && React.createElement("p", { role: "alert" }, error)
    );
  }

  const entry = api.definePlugin(() => ({
    title,
    icon: React.createElement(api.IconsModule.Settings),
    content: React.createElement(Settings),
  }));

export default entry;
