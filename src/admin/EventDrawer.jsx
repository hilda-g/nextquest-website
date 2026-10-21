import { useState, useEffect, useRef } from "react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL     || "";
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
const NOTIFIER_URL    = import.meta.env.VITE_NOTIFIER_URL    || "";
const NOTIFIER_SECRET = import.meta.env.VITE_NOTIFIER_SECRET || "";

const CATEGORIES = [
  { id: "boardgames", label: "🎲 Board Games"  },
  { id: "rpg",        label: "🧙 Tabletop RPG" },
  { id: "larp",       label: "⚔️ LARP"         },
  { id: "festival",   label: "🎪 Festival"      },
  { id: "cosplay",    label: "👽 Cosplay"       },
  { id: "lectures",   label: "🔭 Lectures"      },
  { id: "market",     label: "🛍️ Market"        },
  { id: "other",      label: "🃏 Other"         },
];

const CITIES = ["Nicosia", "Limassol", "Larnaca", "Paphos", "Other"];

const EMPTY_FORM = {
  title:            "",
  title_ru:         "",
  title_el:         "",
  title_uk:         "",
  description:      "",
  description_ru:   "",
  description_el:   "",
  description_uk:   "",
  category:         "boardgames",
  location_city:    "Nicosia",
  location_address: "",
  date_start:       "",
  time_start:       "",
  date_end:         "",
  time_end:         "",
  max_participants: "",
  external_url:     "",
  cover_image_url:  "",
  cover_position:   { x: 50, y: 50 },
  status:           "pending",
  format:           "community",
  is_promo:              false,
  is_recruiting:         false,
  recruiting_month:      "",
  languages:             [],
  is_recurring:          false,
  recurrence_interval:   "weekly",
  hidden_from_upcoming:  false,
};

// Split an ISO/datetime string into { date: "YYYY-MM-DD", time: "HH:MM" }
function fmtSplit(iso) {
  if (!iso) return { date: "", time: "" };
  // Normalise to "YYYY-MM-DDTHH:MM" regardless of whether source uses " " or "T"
  const s = iso.slice(0, 16).replace(" ", "T");
  const [date, time] = s.split("T");
  return { date: date || "", time: time || "" };
}

// ─── Validation ───────────────────────────────────────────────
function validate(form) {
  const errs = {};
  if (!form.title?.trim())                        errs.title       = "Required";
  else if (form.title.trim().length < 3)          errs.title       = "At least 3 characters";
  else if (form.title.trim().length > 100)        errs.title       = "Max 100 characters";
  if (!form.description?.trim())                  errs.description = "Required";
  else if (form.description.trim().length < 20)   errs.description = "At least 20 characters";
  else if (form.description.trim().length > 1000) errs.description = "Max 1000 characters";
  if (!form.cover_image_url?.trim())              errs.cover_url   = "Cover image URL is required";
  if (!form.location_address?.trim())             errs.address     = "Required";
  if (!form.date_start && !form.is_recruiting)            errs.date_start  = "Required";
  if (form.date_end && form.date_start && new Date(`${form.date_end}T${form.time_end || "00:00"}`) <= new Date(`${form.date_start}T${form.time_start || "00:00"}`))
    errs.date_end = "Must be after start date";
  if (form.external_url && !/^https?:\/\/.+/.test(form.external_url))
    errs.external_url = "Must be a valid URL (https://...)";
  return errs;
}

// ─── Input style helper ───────────────────────────────────────
function inputStyle(error) {
  return {
    width: "100%",
    padding: "10px 14px",
    background: error ? "rgba(239,68,68,0.06)" : "rgba(255,255,255,0.05)",
    border: `1px solid ${error ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}`,
    borderRadius: 10, color: "#e8e6f0",
    fontFamily: "'Outfit', sans-serif", fontSize: 14,
    outline: "none", transition: "border-color 0.2s",
    boxSizing: "border-box",
  };
}

// ─── Image Repositioner ───────────────────────────────────────
function ImagePositioner({ src, position, onChange }) {
  const ref      = useRef(null);
  const [pos, setPos]             = useState(position || { x: 50, y: 50 });
  const [zoom, setZoom]           = useState(1);
  const [zoomInput, setZoomInput] = useState("100");
  const [editingZoom, setEditingZoom] = useState(false);
  const dragging = useRef(false);
  const start    = useRef(null);
  // Keep a ref to the latest pos so onUp always fires the correct value
  // (avoids stale closure bug where onChange(pos) captured an old snapshot)
  const latestPos = useRef(pos);

  useEffect(() => {
    const p = position || { x: 50, y: 50 };
    setPos(p);
    latestPos.current = p;
  }, [position]);

  function applyZoom(raw) {
    const z = Math.max(0.3, Math.min(3, Math.round(raw) / 100));
    setZoom(z);
    setZoomInput(String(Math.round(z * 100)));
  }

  function onDown(e) {
    dragging.current = true;
    start.current = { mx: e.clientX, my: e.clientY, px: pos.x, py: pos.y };
    e.preventDefault();
  }

  function onMove(e) {
    if (!dragging.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - start.current.mx) / rect.width)  * 100;
    const dy = ((e.clientY - start.current.my) / rect.height) * 100;
    const nx = Math.max(0, Math.min(100, start.current.px - dx));
    const ny = Math.max(0, Math.min(100, start.current.py - dy));
    const p  = { x: Math.round(nx), y: Math.round(ny) };
    setPos(p);
    latestPos.current = p;   // always up to date, no stale closure
  }

  function onUp() {
    if (dragging.current) {
      dragging.current = false;
      onChange(latestPos.current);  // use ref, not stale state
    }
  }

  function onWheel(e) {
    e.preventDefault();
    applyZoom(zoom * 100 + (e.deltaY < 0 ? 10 : -10));
  }

  function commitZoomInput() {
    const parsed = parseInt(zoomInput, 10);
    if (!isNaN(parsed)) applyZoom(parsed);
    else setZoomInput(String(Math.round(zoom * 100)));
    setEditingZoom(false);
  }

  const btnStyle = {
    width: 28, height: 28, borderRadius: 7, cursor: "pointer",
    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
    color: "#a09cbc", fontSize: 16, display: "flex",
    alignItems: "center", justifyContent: "center", fontFamily: "inherit", flexShrink: 0,
  };

  // zoom >= 1: cover + scale() crops into the image
  // zoom <  1: image shrinks to fit fully inside the frame, no clipping
  const imgStyle = zoom >= 1
    ? {
        position: "absolute", width: "100%", height: "100%",
        left: "50%", top: "50%",
        transform: `translate(calc(-50% + ${(pos.x - 50) * 0.3 * zoom}px), calc(-50% + ${(pos.y - 50) * 0.3 * zoom}px)) scale(${zoom})`,
        objectFit: "cover", pointerEvents: "none", transformOrigin: "center center",
      }
    : {
        position: "absolute",
        maxWidth: `${zoom * 100}%`, maxHeight: `${zoom * 100}%`,
        width: "auto", height: "auto",
        left: "50%", top: "50%",
        transform: `translate(calc(-50% + ${(pos.x - 50) * zoom}px), calc(-50% + ${(pos.y - 50) * zoom}px))`,
        objectFit: "contain", pointerEvents: "none",
      };

  return (
    <div>
      {/* Top bar: hint left, zoom controls right */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 11, color: "#6b6890" }}>
          Drag to reposition · Focus: {pos.x}% {pos.y}%
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <button style={btnStyle} onClick={() => applyZoom(zoom * 100 - 10)}>−</button>
          {editingZoom ? (
            <input
              autoFocus
              value={zoomInput}
              onChange={e => setZoomInput(e.target.value)}
              onBlur={commitZoomInput}
              onKeyDown={e => {
                if (e.key === "Enter")  commitZoomInput();
                if (e.key === "Escape") { setZoomInput(String(Math.round(zoom * 100))); setEditingZoom(false); }
              }}
              style={{
                width: 52, textAlign: "center", padding: "2px 4px",
                background: "rgba(167,139,250,0.12)", border: "1px solid rgba(167,139,250,0.5)",
                borderRadius: 6, color: "#e8e6f0", fontSize: 12,
                fontFamily: "inherit", outline: "none",
              }}
            />
          ) : (
            <span
              onClick={() => setEditingZoom(true)}
              title="Click to type a zoom value (30–300)"
              style={{
                width: 52, textAlign: "center", fontSize: 12, color: "#a09cbc",
                cursor: "text", padding: "2px 4px", borderRadius: 6,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.04)", userSelect: "none",
              }}
            >{Math.round(zoom * 100)}%</span>
          )}
          <button style={btnStyle} onClick={() => applyZoom(zoom * 100 + 10)}>+</button>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={ref}
        onMouseDown={onDown} onMouseMove={onMove}
        onMouseUp={onUp} onMouseLeave={onUp}
        onWheel={onWheel}
        style={{
          position: "relative", height: 180, borderRadius: 12,
          overflow: "hidden", cursor: "grab",
          border: "2px dashed rgba(167,139,250,0.35)", userSelect: "none",
          background: "#0d0d14",
        }}
      >
        <img src={src} alt="" style={imgStyle} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(13,13,20,0.55) 0%, transparent 50%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute",
          top: `${pos.y}%`, left: `${pos.x}%`,
          transform: "translate(-50%, -50%)",
          width: 16, height: 16, borderRadius: "50%",
          border: "2px solid #fff",
          background: "rgba(167,139,250,0.6)",
          pointerEvents: "none",
          boxShadow: "0 0 0 4px rgba(167,139,250,0.2)",
        }} />
      </div>

      {/* Preset buttons */}
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        {[["Top", 50, 10], ["Center", 50, 50], ["Bottom", 50, 90]].map(([label, x, y]) => (
          <button key={label} onClick={() => { const p = { x, y }; setPos(p); onChange(p); }} style={{
            flex: 1, padding: "5px 0", borderRadius: 8,
            background: pos.y === y ? "rgba(167,139,250,0.2)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${pos.y === y ? "rgba(167,139,250,0.4)" : "rgba(255,255,255,0.08)"}`,
            color: pos.y === y ? "#a78bfa" : "#6b6890",
            fontSize: 11, cursor: "pointer", fontFamily: "inherit",
          }}>{label}</button>
        ))}
      </div>
    </div>
  );
}

// ─── Main Drawer ──────────────────────────────────────────────
export default function EventDrawer({ event, onSave, onClose }) {
  const isEdit = !!event?.id;

  const [form, setForm]     = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [dirty, setDirty]   = useState(false);
  const [saving, setSaving] = useState(false);
  const [multiDay, setMultiDay] = useState(false);
  const [visible, setVisible]   = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [orgProfiles, setOrgProfiles] = useState([]);
  const [orgSearch, setOrgSearch]     = useState("");
  const [orgSearchOpen, setOrgSearchOpen] = useState(false);
  const [addrCopied, setAddrCopied]   = useState(false);
  const [uploading, setUploading]     = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [channelFit, setChannelFit] = useState(null); // live "fits Telegram post?" check
  const initialForm = useRef(null);

  useEffect(() => {
    const initial = event?.id
      ? {
          title:            event.title            || "",
          title_ru:         event.title_ru         || "",
          title_el:         event.title_el         || "",
          title_uk:         event.title_uk         || "",
          description:      event.description      || "",
          description_ru:   event.description_ru   || "",
          description_el:   event.description_el   || "",
          description_uk:   event.description_uk   || "",
          category:         event.category         || "boardgames",
          location_city:    event.location_city    || "Nicosia",
          location_address: event.location_address || "",
          date_start:       fmtSplit(event.date_start).date,
          time_start:       fmtSplit(event.date_start).time,
          date_end:         fmtSplit(event.date_end).date,
          time_end:         fmtSplit(event.date_end).time,
          max_participants: event.max_participants  || "",
          external_url:     event.external_url      || "",
          cover_image_url:  event.cover_image_url   || "",
          cover_position:   event.cover_position    || { x: 50, y: 50 },
          status:           event.status            || "pending",
          organizer_username: event.organizer_username || "",
          organizer_contacts: event.organizer_contacts || "",
          organizer_link:     event.organizer_link     || "",
          organizer_address:  event.organizer_address  || "",
          format:             event.format             || "community",
          is_promo:              event.is_promo           || false,
          is_recruiting:         event.is_recruiting      || false,
          recruiting_month:      event.recruiting_month   || "",
          languages:             event.event_languages    || [],
          is_recurring:          event.is_recurring       || false,
          recurrence_interval:   event.recurrence_interval || "weekly",
          hidden_from_upcoming:  event.hidden_from_upcoming || false,
        }
      : { ...EMPTY_FORM };
    setForm(initial);
    initialForm.current = JSON.stringify(initial);
    setMultiDay(
      !!(event?.date_end && event?.date_start &&
        event.date_end.slice(0, 10) !== event.date_start.slice(0, 10))
    );
    setErrors({});
    setDirty(false);
    setUploadError("");
    setActiveTab("details");
    requestAnimationFrame(() => setVisible(true));
  }, [event]);

  // Fetch organizer profiles for the dropdown — deduplicated from events table
  useEffect(() => {
    if (!SUPABASE_URL || !SUPABASE_KEY) return;
    const url = new URL(`${SUPABASE_URL}/rest/v1/events`);
    url.searchParams.set("select", "organizer_username,organizer_contacts,organizer_link,organizer_address,format");
    url.searchParams.set("organizer_username", "not.is.null");
    url.searchParams.set("order", "created_at.desc");
    fetch(url.toString(), {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    })
      .then(r => r.json())
      .then(data => {
        if (!Array.isArray(data)) return;
        // Newest event wins; "@Club" and "club" are treated as the same organizer.
        // Empty fields are filled from that organizer's older events.
        const seen = new Map();
        data.forEach(row => {
          const name = (row.organizer_username || "").trim();
          if (!name) return;
          const key = name.replace(/^@/, "").toLowerCase();
          const prev = seen.get(key);
          if (!prev) { seen.set(key, { ...row, organizer_username: name }); return; }
          ["organizer_contacts", "organizer_link", "organizer_address", "format"].forEach(f => {
            if (!prev[f] && row[f]) prev[f] = row[f];
          });
        });
        setOrgProfiles([...seen.values()].sort((a, b) =>
          a.organizer_username.replace(/^@/, "").localeCompare(b.organizer_username.replace(/^@/, ""), undefined, { sensitivity: "base" })
        ));
      })
      .catch(() => {});
  }, []);

  // Live "will this fit the Telegram channel post?" check.
  // Recomputed (debounced) whenever a field that affects the post's fixed
  // header/footer length changes — not just the description — since a long
  // title, extra languages, or a registration link eat into the same budget.
  useEffect(() => {
    if (!NOTIFIER_URL) { setChannelFit(null); return; }
    if (!form.title.trim() || !form.date_start || !form.time_start ||
        !form.location_city || !form.location_address.trim()) {
      setChannelFit(null);
      return;
    }
    const draftEv = {
      id: event?.id || "draft",
      title: form.title,
      title_ru: form.title_ru,
      description: form.description,
      description_ru: form.description_ru,
      location_city: form.location_city,
      location_address: form.location_address,
      date_start: `${form.date_start}T${form.time_start}:00`,
      date_end: multiDay && form.date_end && form.time_end
        ? `${form.date_end}T${form.time_end}:00`
        : (!multiDay && form.time_end && form.date_start ? `${form.date_start}T${form.time_end}:00` : null),
      max_participants: form.max_participants ? parseInt(form.max_participants) : null,
      external_url: form.external_url || null,
      organizer_username: form.organizer_username || null,
      organizer_contacts: form.organizer_contacts || null,
      organizer_link: form.organizer_link || null,
      event_languages: form.languages.length > 0 ? form.languages : null,
    };

    const timer = setTimeout(() => {
      fetch(`${NOTIFIER_URL}/post/check-length`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Webhook-Secret": NOTIFIER_SECRET },
        body: JSON.stringify({ record: draftEv }),
      })
        .then(r => (r.ok ? r.json() : null))
        .then(data => setChannelFit(data))
        .catch(() => setChannelFit(null));
    }, 500);

    return () => clearTimeout(timer);
  }, [
    form.title, form.title_ru, form.description, form.description_ru,
    form.location_city, form.location_address,
    form.date_start, form.time_start, form.date_end, form.time_end, multiDay,
    form.max_participants, form.external_url,
    form.organizer_username, form.organizer_contacts, form.organizer_link,
    form.languages, event,
  ]);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = ""; // reset so same file can be re-selected after removal
    setUploadError("");
    setUploading(true);
    try {
      const ext = file.name.split(".").pop().toLowerCase() || "jpg";
      const fileName = `covers/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
      const uploadUrl = `${SUPABASE_URL}/storage/v1/object/event-covers/${fileName}`;
      const res = await fetch(uploadUrl, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": file.type || "image/jpeg",
        },
        body: file,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `Upload failed (${res.status})`);
      }
      const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/event-covers/${fileName}`;
      set("cover_image_url", publicUrl);
    } catch (err) {
      setUploadError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }));
    setDirty(true);
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  }

  function handleClose() {
    if (dirty) {
      if (!window.confirm("You have unsaved changes. Discard them?")) return;
    }
    setVisible(false);
    setTimeout(onClose, 250);
  }

  async function handleSave() {
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSaving(true);
    try {
      const desc = form.description.trim();

      // Auto-translate title whenever any translation is missing
      let title_ru = form.title_ru.trim() || null;
      let title_el = form.title_el.trim() || null;
      let title_uk = form.title_uk.trim() || null;

      const titleText = form.title.trim();
      if (titleText && (!title_ru || !title_el || !title_uk)) {
        async function gtranslate(text, lang) {
          try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${lang}&dt=t&q=${encodeURIComponent(text)}`;
            const res = await fetch(url);
            if (!res.ok) return null;
            const data = await res.json();
            return data[0].map(c => c[0]).join("");
          } catch { return null; }
        }
        const [ru, el, uk] = await Promise.all([
          title_ru ? Promise.resolve(title_ru) : gtranslate(titleText, "ru"),
          title_el ? Promise.resolve(title_el) : gtranslate(titleText, "el"),
          title_uk ? Promise.resolve(title_uk) : gtranslate(titleText, "uk"),
        ]);
        title_ru = ru || title_ru;
        title_el = el || title_el;
        title_uk = uk || title_uk;
      }

      // Auto-translate whenever description is present and any translation is missing
      let desc_ru = form.description_ru.trim() || null;
      let desc_el = form.description_el.trim() || null;
      let desc_uk = form.description_uk.trim() || null;

      if (desc && (!desc_ru || !desc_el || !desc_uk)) {
        const [ru, el, uk] = await Promise.all([
          desc_ru ? Promise.resolve(desc_ru) : gtranslate(desc, "ru"),
          desc_el ? Promise.resolve(desc_el) : gtranslate(desc, "el"),
          desc_uk ? Promise.resolve(desc_uk) : gtranslate(desc, "uk"),
        ]);
        desc_ru = ru || desc_ru;
        desc_el = el || desc_el;
        desc_uk = uk || desc_uk;
      }

      const payload = {
        title:            form.title.trim(),
        title_ru:         title_ru,
        title_el:         title_el,
        title_uk:         title_uk,
        description:      desc,
        description_ru:   desc_ru,
        description_el:   desc_el,
        description_uk:   desc_uk,
        category:         form.category,
        location_city:    form.location_city,
        location_address: form.location_address.trim(),
        date_start:       (form.date_start && form.time_start) ? `${form.date_start}T${form.time_start}:00` : null,
        date_end:         multiDay && form.date_end && form.time_end
                            ? `${form.date_end}T${form.time_end}:00`
                            : !multiDay && form.time_end && form.date_start
                              ? `${form.date_start}T${form.time_end}:00`
                              : null,
        max_participants: form.max_participants ? parseInt(form.max_participants) : null,
        external_url:     form.external_url.trim() || null,
        // BUG 2 FIX: use null (allowed by some schemas) or empty string fallback
        // to avoid violating not-null constraint when no image is provided.
        // We pass the value as-is; if empty string is also not allowed, coerce to null
        // only when editing (new events without a cover are blocked by validation below).
        cover_image_url:  form.cover_image_url.trim() || null,
        cover_position:   form.cover_position,
        status:           form.status,
        organizer_username: form.organizer_username.trim() || null,
        organizer_contacts: form.organizer_contacts.trim() || null,
        organizer_link:     form.organizer_link.trim()     || null,
        organizer_address:  (form.organizer_address || "").trim() || null,
        format:             form.format                    || null,
        is_promo:           form.is_promo                  || false,
        is_recruiting:      form.is_recruiting             || false,
        recruiting_month:   form.is_recruiting ? (form.recruiting_month.trim() || null) : null,
        event_languages:    form.languages.length > 0 ? form.languages : null,
        is_recurring:       form.is_recurring               || false,
        recurrence_interval: form.is_recurring ? (form.recurrence_interval || "weekly") : null,
        hidden_from_upcoming: form.hidden_from_upcoming      || false,
      };

      await onSave(payload);
      setVisible(false);
      setTimeout(onClose, 250);
    } catch (err) {
      console.error("Save error:", err);
      setErrors(e => ({ ...e, _global: err.message }));
    } finally {
      setSaving(false);
    }
  }

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") handleClose();
      if ((e.metaKey || e.ctrlKey) && e.key === "s") { e.preventDefault(); handleSave(); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const label = {
    fontSize: 11, color: "#6b6890", fontWeight: 600,
    textTransform: "uppercase", letterSpacing: "0.08em",
    marginBottom: 6, display: "block",
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleClose}
        style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "rgba(8,8,16,0.7)", backdropFilter: "blur(4px)",
          opacity: visible ? 1 : 0, transition: "opacity 0.25s",
        }}
      />

      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 201,
        width: "min(520px, 100vw)",
        background: "#13131f",
        borderLeft: "1px solid rgba(255,255,255,0.07)",
        display: "flex", flexDirection: "column",
        transform: visible ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: "-24px 0 80px rgba(0,0,0,0.5)",
      }}>

        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "20px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          flexShrink: 0,
        }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#e8e6f0" }}>
              {isEdit ? "Edit Event" : "New Event"}
            </div>
            {dirty && (
              <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 2 }}>Unsaved changes</div>
            )}
          </div>
          <button onClick={handleClose} style={{
            width: 34, height: 34, borderRadius: 9,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#6b6890", cursor: "pointer", fontSize: 18,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>×</button>
        </div>

        {/* Tab bar */}
        <div style={{
          display: "flex", gap: 0,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          flexShrink: 0,
          padding: "0 24px",
        }}>
          {[["details", "📋 Details"], ["organizer", "👤 Organizer"], ["translations", "🌐 Translations"]].map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{
              padding: "10px 16px", fontSize: 12, fontWeight: 600,
              fontFamily: "inherit", cursor: "pointer", border: "none",
              background: "none",
              color: activeTab === id ? "#a78bfa" : "#6b6890",
              borderBottom: activeTab === id ? "2px solid #a78bfa" : "2px solid transparent",
              marginBottom: -1, transition: "all 0.15s",
            }}>{label}</button>
          ))}
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 22 }}>

          {errors._global && (
            <div style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#fca5a5", fontSize: 13 }}>
              ✗ {errors._global}
            </div>
          )}

          {/* ── TRANSLATIONS TAB ── */}
          {activeTab === "translations" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(167,139,250,0.07)", border: "1px solid rgba(167,139,250,0.2)", color: "#9996b8", fontSize: 12, lineHeight: 1.6 }}>
                🤖 These translations are generated automatically when you save. You can review and edit them here.
              </div>
              {[
                ["ru", "🇷🇺 Russian",    "title_ru",  "description_ru"],
                ["el", "🇬🇷 Greek",      "title_el",  "description_el"],
                ["uk", "🇺🇦 Ukrainian",  "title_uk",  "description_uk"],
              ].map(([, langLabel, titleField, descField]) => (
                <div key={descField} style={{ display: "flex", flexDirection: "column", gap: 10, padding: "14px 16px", borderRadius: 12, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#a09cbc" }}>{langLabel}</div>

                  <div>
                    <span style={label}>Title</span>
                    <input
                      style={inputStyle()}
                      value={form[titleField]}
                      onChange={e => set(titleField, e.target.value)}
                      placeholder="Title translation…"
                      onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                      onBlur={ev  => ev.target.style.borderColor = "rgba(255,255,255,0.1)"}
                    />
                  </div>

                  <div>
                    <span style={label}>Description</span>
                    <textarea
                      style={{ ...inputStyle(), minHeight: 110, resize: "vertical" }}
                      value={form[descField]}
                      onChange={e => set(descField, e.target.value)}
                      placeholder="Description translation…"
                      onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                      onBlur={ev  => ev.target.style.borderColor = "rgba(255,255,255,0.1)"}
                    />
                    <div style={{ fontSize: 11, color: "#4a4868", marginTop: 4, textAlign: "right" }}>
                      {form[descField].length} chars
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── ORGANIZER TAB ── */}
          {activeTab === "organizer" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(167,139,250,0.07)", border: "1px solid rgba(167,139,250,0.2)", color: "#9996b8", fontSize: 12, lineHeight: 1.6 }}>
                👤 These fields are auto-filled from the organizer's bot profile. Edit here to override for this specific event.
              </div>

              {/* ── Fill from existing organizer: search by name ── */}
              {orgProfiles.length > 0 && (() => {
                const q = orgSearch.trim().replace(/^@/, "").toLowerCase();
                const matches = q
                  ? orgProfiles.filter(p => p.organizer_username.replace(/^@/, "").toLowerCase().includes(q))
                  : orgProfiles;
                const applyOrg = p => {
                  set("organizer_username", p.organizer_username || "");
                  set("organizer_contacts", p.organizer_contacts || "");
                  set("organizer_link",     p.organizer_link     || "");
                  set("organizer_address",  p.organizer_address  || "");
                  setOrgSearch("");
                  setOrgSearchOpen(false);
                };
                return (
                  <div style={{ position: "relative" }}>
                    <span style={label}>Fill from existing organizer ({orgProfiles.length})</span>
                    <input
                      style={inputStyle()}
                      value={orgSearch}
                      onChange={e => { setOrgSearch(e.target.value); setOrgSearchOpen(true); }}
                      placeholder="🔍 Search organizer by name…"
                      onFocus={ev => { ev.target.style.borderColor = "rgba(167,139,250,0.5)"; setOrgSearchOpen(true); }}
                      onBlur={ev  => { ev.target.style.borderColor = "rgba(255,255,255,0.1)"; setTimeout(() => setOrgSearchOpen(false), 150); }}
                    />
                    {orgSearchOpen && (
                      <div style={{
                        position: "absolute", top: "100%", left: 0, right: 0, zIndex: 20, marginTop: 4,
                        maxHeight: 240, overflowY: "auto",
                        background: "#1a1830", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 10,
                        boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                      }}>
                        {matches.length === 0 ? (
                          <div style={{ padding: "10px 14px", fontSize: 13, color: "#6b6890" }}>No matches</div>
                        ) : matches.map(p => {
                          const fmtIcon = { private: "🔒", community: "✨", official: "🎉" }[p.format] || "👤";
                          return (
                            <div
                              key={p.organizer_username}
                              onMouseDown={e => { e.preventDefault(); applyOrg(p); }}
                              onMouseEnter={e => e.currentTarget.style.background = "rgba(167,139,250,0.12)"}
                              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                              style={{ padding: "9px 14px", fontSize: 14, color: "#e8e6f0", cursor: "pointer", fontFamily: "'Outfit', sans-serif" }}
                            >
                              {fmtIcon} {p.organizer_username}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
              <div>
                <span style={label}>Organizer Name / Username</span>
                <input
                  style={inputStyle()}
                  value={form.organizer_username}
                  onChange={e => set("organizer_username", e.target.value)}
                  placeholder="@username or Club Name"
                  onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                  onBlur={ev  => ev.target.style.borderColor = "rgba(255,255,255,0.1)"}
                />
              </div>
              <div>
                <span style={label}>Organizer Contact</span>
                <input
                  style={inputStyle()}
                  value={form.organizer_contacts}
                  onChange={e => set("organizer_contacts", e.target.value)}
                  placeholder="@username, phone, link…"
                  onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                  onBlur={ev  => ev.target.style.borderColor = "rgba(255,255,255,0.1)"}
                />
              </div>
              <div>
                <span style={label}>Organizer Link</span>
                <input
                  style={inputStyle()}
                  value={form.organizer_link}
                  onChange={e => set("organizer_link", e.target.value)}
                  placeholder="https://... (club site, TG channel, etc.)"
                  onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                  onBlur={ev  => ev.target.style.borderColor = "rgba(255,255,255,0.1)"}
                />
              </div>
              <div>
                <span style={label}>Organizer Address</span>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    style={inputStyle()}
                    value={form.organizer_address || ""}
                    onChange={e => set("organizer_address", e.target.value)}
                    placeholder="Usual venue address"
                    onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                    onBlur={ev  => ev.target.style.borderColor = "rgba(255,255,255,0.1)"}
                  />
                  <button
                    type="button"
                    disabled={!(form.organizer_address || "").trim()}
                    onClick={() => {
                      set("location_address", form.organizer_address.trim());
                      setAddrCopied(true);
                      setTimeout(() => setAddrCopied(false), 1500);
                    }}
                    title="Copy this address into the event's Address field (Details tab)"
                    style={{
                      flexShrink: 0, padding: "0 14px", borderRadius: 10,
                      border: "1px solid rgba(167,139,250,0.35)",
                      background: addrCopied ? "rgba(34,197,94,0.15)" : "rgba(167,139,250,0.1)",
                      color: addrCopied ? "#86efac" : "#c4b5fd",
                      fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 600,
                      cursor: (form.organizer_address || "").trim() ? "pointer" : "not-allowed",
                      opacity: (form.organizer_address || "").trim() ? 1 : 0.4,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {addrCopied ? "✓ Copied" : "📋 Copy to event"}
                  </button>
                </div>
              </div>
              <div>
                <span style={label}>Format</span>
                <select
                  value={form.format || "community"}
                  onChange={e => set("format", e.target.value)}
                  style={{
                    width: "100%", padding: "10px 14px",
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10, color: "#e8e6f0", fontFamily: "inherit", fontSize: 14,
                  }}
                >
                  <option value="private">🔒 Private</option>
                  <option value="community">✨ Community</option>
                  <option value="official">🎉 Official</option>
                </select>
              </div>
            </div>
          )}
          {activeTab === "details" && (<>

          {/* ── Cover image ── */}
          <div>
            <span style={label}>Cover Image</span>
            {form.cover_image_url ? (
              <ImagePositioner
                src={form.cover_image_url}
                position={form.cover_position}
                onChange={p => set("cover_position", p)}
              />
            ) : (
              <div style={{
                height: 140, borderRadius: 12,
                border: "2px dashed rgba(255,255,255,0.08)",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                color: "#4a4868", fontSize: 13, gap: 6,
              }}>
                <span style={{ fontSize: 28 }}>🖼</span>
                No cover image yet
              </div>
            )}

            {/* Upload button */}
            <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <label style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "7px 14px", borderRadius: 8,
                cursor: uploading ? "default" : "pointer",
                background: uploading ? "rgba(167,139,250,0.06)" : "rgba(167,139,250,0.1)",
                border: "1px solid rgba(167,139,250,0.3)",
                color: uploading ? "#6b6890" : "#a78bfa",
                fontSize: 12, fontFamily: "inherit",
                opacity: uploading ? 0.7 : 1,
                pointerEvents: uploading ? "none" : "auto",
              }}>
                {uploading ? "⏳ Uploading…" : "⬆️ Upload image"}
                <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleUpload} />
              </label>
              {uploadError && (
                <span style={{ fontSize: 11, color: "#fca5a5" }}>{uploadError}</span>
              )}
            </div>

            {form.cover_image_url && (
              <div style={{ marginTop: 10 }}>
                <button onClick={() => set("cover_image_url", "")} style={{
                  padding: "7px 14px", borderRadius: 8, cursor: "pointer",
                  background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)",
                  color: "#ef4444", fontSize: 12, fontFamily: "inherit",
                }}>Remove image</button>
              </div>
            )}

            <div style={{ marginTop: 12 }}>
              <span style={{ ...label, marginBottom: 6 }}>Image URL</span>
              <input
                style={inputStyle(errors.cover_url)}
                value={form.cover_image_url}
                onChange={e => set("cover_image_url", e.target.value)}
                placeholder="Paste image URL (https://...)"
                onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                onBlur={ev  => ev.target.style.borderColor = errors.cover_url ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
              />
              {errors.cover_url && (
                <div style={{ fontSize: 11, color: "#fca5a5", marginTop: 4 }}>{errors.cover_url}</div>
              )}
            </div>
          </div>

          {/* ── Title ── */}
          <div>
            <span style={label}>Title *</span>
            <input
              style={inputStyle(errors.title)}
              value={form.title}
              onChange={e => set("title", e.target.value)}
              placeholder="Event title"
              onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
              onBlur={ev  => ev.target.style.borderColor = errors.title ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
            />
            {errors.title && <div style={{ fontSize: 11, color: "#fca5a5", marginTop: 4 }}>{errors.title}</div>}
          </div>

          {/* ── Description ── */}
          <div>
            <span style={label}>Description *</span>
            <textarea
              style={{ ...inputStyle(errors.description), minHeight: 110, resize: "vertical" }}
              value={form.description}
              onChange={e => set("description", e.target.value)}
              placeholder="What's this event about?"
              onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
              onBlur={ev  => ev.target.style.borderColor = errors.description ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
            />
            <div style={{ fontSize: 11, color: errors.description ? "#fca5a5" : "#4a4868", marginTop: 4, display: "flex", justifyContent: "space-between" }}>
              <span>{errors.description || ""}</span>
              <span>{form.description.length}/1000</span>
            </div>
            {channelFit && (
              <div style={{
                fontSize: 11, marginTop: 4,
                color: channelFit.fits ? "#6ee7a8" : "#8b88ad",
              }}>
                {channelFit.fits
                  ? `✓ Fits as a single Telegram photo post (${channelFit.description_length}/${channelFit.available_for_description} chars used)`
                  : `ℹ️ ${channelFit.overflow} chars over the photo-caption limit — will post as photo + a separate follow-up message with the full text`}
              </div>
            )}
          </div>

          {/* ── Category + City ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <span style={label}>Category</span>
              <select style={inputStyle()} value={form.category} onChange={e => set("category", e.target.value)}>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <span style={label}>City</span>
              <select style={inputStyle()} value={form.location_city} onChange={e => set("location_city", e.target.value)}>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          {/* ── Address ── */}
          <div>
            <span style={label}>Address *</span>
            <input
              style={inputStyle(errors.address)}
              value={form.location_address}
              onChange={e => set("location_address", e.target.value)}
              placeholder="Venue address"
              onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
              onBlur={ev  => ev.target.style.borderColor = errors.address ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
            />
            {errors.address && <div style={{ fontSize: 11, color: "#fca5a5", marginTop: 4 }}>{errors.address}</div>}
          </div>

          {/* ── Dates ── */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={label}>Date & Time *</span>
              <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#6b6890" }}>
                <input type="checkbox" checked={multiDay} onChange={e => setMultiDay(e.target.checked)}
                  style={{ accentColor: "#a78bfa" }} />
                Multi-day
              </label>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {/* Start row */}
              <div>
                <span style={{ ...label, marginBottom: 4 }}>{multiDay ? "Start" : "Date"}</span>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 90px", gap: 8 }}>
                  <input type="date" style={inputStyle(errors.date_start)}
                    value={form.date_start} onChange={e => set("date_start", e.target.value)}
                    onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                    onBlur={ev  => ev.target.style.borderColor = errors.date_start ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
                  />
                  <input
                    type="text" placeholder="HH:MM" maxLength={5}
                    style={{ ...inputStyle(errors.date_start), width: "100%", textAlign: "center" }}
                    value={form.time_start} onChange={e => set("time_start", e.target.value)}
                    onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                    onBlur={ev  => ev.target.style.borderColor = errors.date_start ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
                  />
                </div>
                {errors.date_start && <div style={{ fontSize: 11, color: "#fca5a5", marginTop: 4 }}>{errors.date_start}</div>}
              </div>
              {/* End row — always visible */}
              <div>
                <span style={{ ...label, marginBottom: 4 }}>End {!multiDay && <span style={{ color: "#4a4868", fontWeight: 400 }}>(same day)</span>}</span>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 90px", gap: 8 }}>
                  {multiDay ? (
                    <input type="date" style={inputStyle(errors.date_end)}
                      value={form.date_end} onChange={e => set("date_end", e.target.value)}
                      onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                      onBlur={ev  => ev.target.style.borderColor = errors.date_end ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
                    />
                  ) : (
                    <div style={{ ...inputStyle(), display: "flex", alignItems: "center", color: "#4a4868", fontSize: 13 }}>
                      {form.date_start || "—"}
                    </div>
                  )}
                  <input
                    type="text" placeholder="HH:MM" maxLength={5}
                    style={{ ...inputStyle(errors.date_end), width: "100%", textAlign: "center" }}
                    value={form.time_end} onChange={e => set("time_end", e.target.value)}
                    onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
                    onBlur={ev  => ev.target.style.borderColor = errors.date_end ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
                  />
                </div>
                {errors.date_end && <div style={{ fontSize: 11, color: "#fca5a5", marginTop: 4 }}>{errors.date_end}</div>}
              </div>
            </div>
          </div>

          {/* ── Recurring event ── */}
          <div>
            <div
              onClick={() => set("is_recurring", !form.is_recurring)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "13px 16px", borderRadius: 12, cursor: "pointer",
                background: form.is_recurring
                  ? "rgba(16,185,129,0.08)"
                  : "rgba(255,255,255,0.03)",
                border: form.is_recurring
                  ? "1px solid rgba(16,185,129,0.35)"
                  : "1px solid rgba(255,255,255,0.08)",
                transition: "all 0.2s",
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: form.is_recurring ? "#6ee7b7" : "#e8e6f0" }}>
                  🔁 Recurring Event
                </div>
                <div style={{ fontSize: 11, color: "#6b6890", marginTop: 2 }}>
                  Regular meetup — enables "Create next occurrence" in menu
                </div>
              </div>
              <div style={{
                width: 38, height: 22, borderRadius: 999, flexShrink: 0,
                background: form.is_recurring ? "#10b981" : "rgba(255,255,255,0.1)",
                position: "relative", transition: "all 0.2s",
              }}>
                <div style={{
                  position: "absolute", top: 3,
                  left: form.is_recurring ? 19 : 3,
                  width: 16, height: 16, borderRadius: "50%",
                  background: "#fff", transition: "left 0.2s",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                }} />
              </div>
            </div>

            {form.is_recurring && (
              <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                {[
                  { value: "weekly",    label: "Weekly",    hint: "+7 days" },
                  { value: "biweekly",  label: "Biweekly",  hint: "+14 days" },
                  { value: "monthly",   label: "Monthly",   hint: "+1 month" },
                ].map(({ value, label: lbl, hint }) => {
                  const active = form.recurrence_interval === value;
                  return (
                    <button
                      key={value}
                      onClick={e => { e.stopPropagation(); set("recurrence_interval", value); }}
                      style={{
                        flex: 1, padding: "9px 0", borderRadius: 9, cursor: "pointer",
                        background: active ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${active ? "rgba(16,185,129,0.45)" : "rgba(255,255,255,0.08)"}`,
                        color: active ? "#6ee7b7" : "#6b6890",
                        fontSize: 12, fontFamily: "inherit",
                        display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                      }}
                    >
                      <span style={{ fontWeight: 700 }}>{lbl}</span>
                      <span style={{ fontSize: 10, opacity: 0.7 }}>{hint}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Hide from Upcoming ── */}
          <div
            onClick={() => set("hidden_from_upcoming", !form.hidden_from_upcoming)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "13px 16px", borderRadius: 12, cursor: "pointer",
              background: form.hidden_from_upcoming
                ? "rgba(245,158,11,0.08)"
                : "rgba(255,255,255,0.03)",
              border: form.hidden_from_upcoming
                ? "1px solid rgba(245,158,11,0.35)"
                : "1px solid rgba(255,255,255,0.08)",
              transition: "all 0.2s",
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: form.hidden_from_upcoming ? "#fbbf24" : "#e8e6f0" }}>
                👁 Hide from Upcoming
              </div>
              <div style={{ fontSize: 11, color: "#6b6890", marginTop: 2 }}>
                Event still appears in Calendar, Archive and via direct link
              </div>
            </div>
            <div style={{
              width: 38, height: 22, borderRadius: 999, flexShrink: 0,
              background: form.hidden_from_upcoming ? "#f59e0b" : "rgba(255,255,255,0.1)",
              position: "relative", transition: "all 0.2s",
            }}>
              <div style={{
                position: "absolute", top: 3,
                left: form.hidden_from_upcoming ? 19 : 3,
                width: 16, height: 16, borderRadius: "50%",
                background: "#fff", transition: "left 0.2s",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              }} />
            </div>
          </div>

          {/* ── Max participants ── */}
          <div>
            <span style={label}>Max Participants</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["", "10", "20", "30", "50", "100"].map(v => (
                <button key={v} onClick={() => set("max_participants", v)} style={{
                  padding: "7px 14px", borderRadius: 9, cursor: "pointer",
                  background: form.max_participants === v ? "rgba(167,139,250,0.2)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${form.max_participants === v ? "rgba(167,139,250,0.4)" : "rgba(255,255,255,0.08)"}`,
                  color: form.max_participants === v ? "#a78bfa" : "#6b6890",
                  fontSize: 12, fontFamily: "inherit",
                }}>{v === "" ? "No limit" : v}</button>
              ))}
              <input
                style={{ ...inputStyle(), width: 90, padding: "7px 10px" }}
                value={["", "10", "20", "30", "50", "100"].includes(String(form.max_participants)) ? "" : form.max_participants}
                onChange={e => set("max_participants", e.target.value)}
                placeholder="Custom"
                type="number" min="1"
              />
            </div>
          </div>

          {/* ── External URL ── */}
          <div>
            <span style={label}>Registration URL</span>
            <input
              style={inputStyle(errors.external_url)}
              value={form.external_url}
              onChange={e => set("external_url", e.target.value)}
              placeholder="https://... (optional)"
              onFocus={ev => ev.target.style.borderColor = "rgba(167,139,250,0.5)"}
              onBlur={ev  => ev.target.style.borderColor = errors.external_url ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.1)"}
            />
            {errors.external_url && <div style={{ fontSize: 11, color: "#fca5a5", marginTop: 4 }}>{errors.external_url}</div>}
          </div>

          {/* ── Status (edit only) ── */}
          {isEdit && (
            <div>
              <span style={label}>Status</span>
              <div style={{ display: "flex", gap: 8 }}>
                {["pending", "published", "cancelled"].map(s => {
                  const colors = {
                    pending:   ["#f59e0b", "rgba(245,158,11,0.15)", "rgba(245,158,11,0.35)"],
                    published: ["#10b981", "rgba(16,185,129,0.15)", "rgba(16,185,129,0.35)"],
                    cancelled: ["#ef4444", "rgba(239,68,68,0.15)", "rgba(239,68,68,0.35)"],
                  };
                  const [c, bg, border] = colors[s];
                  const active = form.status === s;
                  return (
                    <button key={s} onClick={() => set("status", s)} style={{
                      flex: 1, padding: "8px 0", borderRadius: 9, cursor: "pointer",
                      background: active ? bg : "rgba(255,255,255,0.03)",
                      border: `1px solid ${active ? border : "rgba(255,255,255,0.08)"}`,
                      color: active ? c : "#4a4868",
                      fontSize: 12, fontFamily: "inherit", textTransform: "capitalize",
                    }}>{s}</button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── Promo toggle ── */}
          <div
            onClick={() => set("is_promo", !form.is_promo)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "13px 16px", borderRadius: 12, cursor: "pointer",
              background: form.is_promo
                ? "linear-gradient(135deg, rgba(124,58,237,0.18), rgba(6,182,212,0.12))"
                : "rgba(255,255,255,0.03)",
              border: form.is_promo
                ? "1px solid rgba(167,139,250,0.4)"
                : "1px solid rgba(255,255,255,0.08)",
              transition: "all 0.2s",
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: form.is_promo ? "#c4b5fd" : "#e8e6f0" }}>
                ⭐ Promo Event
              </div>
              <div style={{ fontSize: 11, color: "#6b6890", marginTop: 2 }}>
                Pinned to top · Upcoming only · Bot CTA in modal
              </div>
            </div>
            <div style={{
              width: 38, height: 22, borderRadius: 999, flexShrink: 0,
              background: form.is_promo
                ? "linear-gradient(135deg, #7c3aed, #06b6d4)"
                : "rgba(255,255,255,0.1)",
              position: "relative", transition: "all 0.2s",
            }}>
              <div style={{
                position: "absolute", top: 3,
                left: form.is_promo ? 19 : 3,
                width: 16, height: 16, borderRadius: "50%",
                background: "#fff", transition: "left 0.2s",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              }} />
            </div>
          </div>

          {/* ── Looking for players toggle ── */}
          <div
            onClick={() => set("is_recruiting", !form.is_recruiting)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "13px 16px", borderRadius: 12, cursor: "pointer",
              background: form.is_recruiting
                ? "rgba(16,185,129,0.12)"
                : "rgba(255,255,255,0.03)",
              border: form.is_recruiting
                ? "1px solid rgba(16,185,129,0.4)"
                : "1px solid rgba(255,255,255,0.08)",
              transition: "all 0.2s",
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: form.is_recruiting ? "#6ee7b7" : "#e8e6f0" }}>
                🎯 Looking for Players
              </div>
              <div style={{ fontSize: 11, color: "#6b6890", marginTop: 2 }}>
                No fixed date · Upcoming only · Shown in separate section
              </div>
            </div>
            <div style={{
              width: 38, height: 22, borderRadius: 999, flexShrink: 0,
              background: form.is_recruiting ? "#10b981" : "rgba(255,255,255,0.1)",
              position: "relative", transition: "all 0.2s",
            }}>
              <div style={{
                position: "absolute", top: 3,
                left: form.is_recruiting ? 19 : 3,
                width: 16, height: 16, borderRadius: "50%",
                background: "#fff", transition: "left 0.2s",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              }} />
            </div>
          </div>

          {form.is_recruiting && (
            <div>
              <span style={{ fontSize: 11, color: "#6b6890", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6, display: "block" }}>
                Month / Period
              </span>
              <input
                type="text"
                placeholder="e.g. July 2026"
                value={form.recruiting_month}
                onChange={e => set("recruiting_month", e.target.value)}
                style={{
                  width: "100%", padding: "10px 14px", borderRadius: 10,
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#e8e6f0", fontSize: 14, fontFamily: "inherit", outline: "none",
                }}
              />
            </div>
          )}

          {/* ── Event Languages ── */}
          <div>
            <span style={{ fontSize: 11, color: "#6b6890", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8, display: "block" }}>
              Event Languages
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              {[
                { code: "el",  label: "EL" },
                { code: "ru",  label: "RU" },
                { code: "uk",  label: "UKR" },
                { code: "en",  label: "EN" },
              ].map(({ code, label }) => {
                const active = form.languages.includes(code);
                return (
                  <button
                    key={code}
                    onClick={() => {
                      const next = active
                        ? form.languages.filter(l => l !== code)
                        : [...form.languages, code];
                      set("languages", next);
                    }}
                    style={{
                      flex: 1, padding: "8px 0", borderRadius: 9, cursor: "pointer",
                      background: active ? "rgba(167,139,250,0.18)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${active ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.08)"}`,
                      color: active ? "#c4b5fd" : "#4a4868",
                      fontSize: 12, fontWeight: 700, fontFamily: "inherit",
                      letterSpacing: "0.06em", transition: "all 0.15s",
                    }}
                  >{label}</button>
                );
              })}
            </div>
          </div>

          </>)}{/* end details tab */}

        </div>{/* end scrollable body */}

        {/* Footer */}
        <div style={{
          padding: "16px 24px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex", gap: 10, flexShrink: 0,
          background: "#13131f",
        }}>
          <button onClick={handleClose} style={{
            flex: 1, padding: "11px 0", borderRadius: 10, cursor: "pointer",
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            color: "#6b6890", fontSize: 14, fontFamily: "inherit",
          }}>Cancel</button>
          <button onClick={handleSave} disabled={saving} style={{
            flex: 2, padding: "11px 0", borderRadius: 10, cursor: saving ? "default" : "pointer",
            background: saving ? "rgba(124,58,237,0.4)" : "linear-gradient(135deg, #7c3aed, #a78bfa)",
            border: "none", color: "#fff", fontSize: 14, fontWeight: 700,
            fontFamily: "inherit", opacity: saving ? 0.7 : 1,
            boxShadow: saving ? "none" : "0 4px 16px rgba(124,58,237,0.35)",
          }}>
            {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Event"}
          </button>
        </div>

      </div>
    </>
  );
}
