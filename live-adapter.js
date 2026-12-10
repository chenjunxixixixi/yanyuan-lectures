"use strict";

window.convertLectureData = function (payload) {
  const rows = (value) => Array.isArray(value) ? value.filter((row) => row && typeof row === "object") : [];
  const text = (value) => typeof value === "string" ? value : "";
  const fields = (value) => Object.fromEntries(Object.entries(value || {}).filter(([, item]) => typeof item === "string"));
  const category = (school) => {
    if (/信息管理|法学院|法学|政治|政府管理|社会学|教育|哲学|文学|历史|新闻|国际关系|马克思/.test(school)) return "humanities";
    if (/数学|统计|计算机|信息科学/.test(school)) return "math";
    if (/电子|材料|物理|地球|化学|环境/.test(school)) return "physics";
    if (/经济|管理|国发|国家发展|光华/.test(school)) return "economics";
    if (/公共卫生|生命|医学|交叉|心理|农业/.test(school)) return "interdisciplinary";
    return "humanities";
  };
  const dateOnly = (value) => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
    const day = new Date(value + "T00:00:00Z");
    return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === value ? value : "";
  };
  const clock = (value) => {
    const matches = value.matchAll(/(?:^|[^\d])(\d{1,2})[:：](\d{2})(?!\d)/g);
    return Array.from(matches)
      .filter(([, hour, minute]) => Number(hour) < 24 && Number(minute) < 60)
      .map(([, hour, minute]) => hour.padStart(2, "0") + ":" + minute);
  };
  const events = [];
  const seen = new Set();
  const counts = new Map();
  for (const row of rows(payload?.lectures)) {
    const id = text(row.id).trim();
    const title = text(row.title).trim();
    if (!id || !title || seen.has(id)) continue;
    seen.add(id);
    const source = text(row.source_id);
    const school = text(row.school);
    const time = text(row.time);
    const times = clock(time);
    const ambiguous = /上午|下午|晚上/.test(time) && times.some((entry) => Number(entry.slice(0, 2)) < 12);
    const image = text(row.image_url);
    events.push({
      id, source, school, publisher: text(row.publisher) || school,
      publishedAt: dateOnly(row.published_at), category: category(school), url: text(row.url), title,
      date: dateOnly(row.date), start: ambiguous ? null : times[0] || null, end: ambiguous ? null : times[1] || null,
      speaker: text(row.speaker), location: text(row.location), rawTime: time,
      campus: text(row.campus), building: text(row.building), buildingEn: text(row.building_en),
      registration: text(row.registration_url), registrationInNotice: row.registration_in_notice === true,
      image, poster: text(row.poster_url) || image, posterDigest: fields(row.poster_digest), en: fields(row.en),
    });
    counts.set(source, (counts.get(source) || 0) + 1);
  }
  events.sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999") || (a.start || "").localeCompare(b.start || ""));
  const sources = rows(payload?.sources)
    .filter((row) => text(row.id).trim() && text(row.name).trim())
    .map((row) => ({
      id: row.id, name: row.name, url: text(row.url),
      count: Math.max(counts.get(row.id) || 0, Number(payload.source_counts?.[row.id]) || 0),
      state: row.status === "ok" ? "ok" : "cached", channel: "公开讲座公告", updatedAt: text(row.attempted_at),
    }));
  const timestamp = text(payload?.updated_at);
  const recent = payload?.recent === true;
  const total = recent && Number.isSafeInteger(payload.total) ? Math.max(events.length, payload.total) : events.length;
  return { updatedAt: Number.isFinite(Date.parse(timestamp)) ? timestamp : "", events, sources, recent, total,
    schools: recent ? fields(payload.schools) : {} };
};

window.YANYUAN_DATA = window.convertLectureData(window.LECTURE_DATA);
