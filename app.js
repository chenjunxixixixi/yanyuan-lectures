"use strict";

const languageKey = "yanyuan-lectures.language";
const linkParams = new URLSearchParams(location.search);
const english = {
  "燕园讲坛": "Yanyuan Lectures",
  "北京大学讲座索引": "Peking University Lecture Index",
  "燕园讲坛 · 北京大学讲座索引": "Yanyuan Lectures · Peking University",
  "燕园讲坛聚合北京大学院系公开讲座、论坛和学术报告，支持学科检索、日历和收藏。": "Browse public lectures, forums and academic talks from Peking University.",
  "跳到讲座列表": "Skip to lectures",
  "主导航": "Main navigation",
  "讲座速览": "Browse",
  "讲座日历": "Lecture calendar",
  "数据来源": "Sources",
  "我的收藏": "Saved lectures",
  "冬日朝霞下的未名湖与博雅塔": "Weiming Lake and Boya Tower at dawn in winter",
  "首页风景": "Campus photos",
  "上一张风景": "Previous campus photo",
  "下一张风景": "Next campus photo",
  "未名湖晨光": "Weiming Lake at Dawn",
  "北京大学西门": "Peking University West Gate",
  "朗润园石桥": "Langrun Garden Stone Bridge",
  "未名湖秋色": "Autumn at Weiming Lake",
  "阳光下的北京大学西门": "Peking University's West Gate in the sun",
  "树荫下的朗润园石桥": "The stone bridge shaded by trees in Langrun Garden",
  "金色树影倒映在未名湖中": "Golden trees reflected in Weiming Lake",
  "北京大学 · 校园讲座指南": "Peking University Campus Lecture Guide",
  "燕园": "Yanyuan",
  "讲坛": "Lectures",
  "聚合北大院系公开讲座、论坛与学术报告，": "Public lectures, forums and academic talks from Peking University.",
  "按学科、日期和地点查找。": "Search by subject, date or venue.",
  "浏览讲座": "Browse lectures",
  "查看日历": "View calendar",
  "未来七天": "Next 7 days",
  "近期讲座": "Upcoming lectures",
  "暂无即将举行的讲座": "No upcoming lectures",
  "分享讲座": "Share lecture",
  "分享此页": "Share this view",
  "链接已复制": "Link copied",
  "复制此链接": "Copy this link",
  "未找到分享的讲座": "The shared lecture could not be found",
  "讲座统计": "Lecture statistics",
  "已收录": "Notices",
  "待开始": "Upcoming",
  "公告来源": "Sources",
  "按时间与学科找到感兴趣的讲座": "Find talks by date and subject",
  "选择日期，查看当天的讲座安排": "Choose a date to see the schedule",
  "已收藏的讲座保存在当前浏览器": "Your saved lectures are stored in this browser",
  "搜索讲座": "Search lectures",
  "搜索标题、主讲人或地点": "Search by title, speaker or venue",
  "展示方式": "Display mode",
  "列表": "List",
  "日历": "Calendar",
  "正在连接更新服务": "Connecting to the update service",
  "立即更新": "Refresh",
  "刷新列表": "Refresh list",
  "按学院筛选": "Filter by department",
  "全部学院 / 单位": "All departments",
  "学科筛选": "Filter by subject",
  "全部学科": "All subjects",
  "数学与计算": "Math & computing",
  "物理科学": "Physical sciences",
  "经济与管理": "Economics & management",
  "人文社科": "Humanities & social sciences",
  "生命与交叉": "Life & interdisciplinary sciences",
  "讲座时间范围": "Date range",
  "即将举行": "Upcoming",
  "所有日期": "All dates",
  "往期讲座": "Past lectures",
  "日期待确认": "Date unconfirmed",
  "上个月": "Previous month",
  "今天": "Today",
  "下个月": "Next month",
  "选择讲座日期": "Choose a lecture date",
  "查看本月全部": "Show whole month",
  "北京时间": "Beijing time",
  "清除筛选": "Clear filters",
  "加载更多": "Show more",
  "下一页": "Next page",
  "上一页": "Previous page",
  "启用 JavaScript 后即可查看和筛选讲座。": "Enable JavaScript to browse and filter lectures.",
  "讲座安排及参加方式以院系原始公告为准。": "Check the original notice for schedules and attendance details.",
  "图片来源": "Photo credits",
  "学院官网": "Official website",
  "公众号公告索引": "WeChat notice index",
  "缺少讲座海报时，卡片会使用北大校园风景。": "Cards use Peking University campus views when a lecture poster is unavailable.",
  "校园照片按原许可证使用，已裁切及缩放。": "Campus photos have been cropped and resized and retain their original licenses.",
  "首页未名湖与博雅塔，隋雪纯摄。": "Weiming Lake and Boya Tower, photographed by Sui Xuechun. ",
  "数院阅览空间。": "School of Mathematical Sciences reading area. ",
  "物院雪景。": "School of Physics in the snow. ",
  "经院秋景。": "School of Economics in autumn. ",
  "图书馆通识参阅厅。": "Peking University Library reading room. ",
  "前沿交叉学科研讨会。": "Academy for Advanced Interdisciplinary Studies seminar. ",
  "北京大学官网": "Peking University",
  "数学科学学院官网": "School of Mathematical Sciences",
  "物理学院官网": "School of Physics",
  "经济学院官网": "School of Economics",
  "北京大学新闻网": "Peking University News",
  "前沿交叉学科研究院官网": "Academy for Advanced Interdisciplinary Studies",
  "在燕园，与思想相遇": "A guide to public lectures at Peking University",
  "详情": "Details",
  "查看详情": "View details",
  "查看原文 ↗": "Original ↗",
  "关闭讲座详情": "Close lecture details",
  "时间": "Time",
  "地点": "Venue",
  "校区": "Campus",
  "报名 ↗": "Register ↗",
  "报名见原文 ↗": "Registration in original notice ↗",
  "校区地图 ↗": "Campus map ↗",
  "燕园校区": "Yanyuan Campus",
  "深圳研究生院": "Shenzhen Graduate School",
  "承泽园": "Chengzeyuan",
  "医学部": "Health Science Center",
  "昌平校区": "Changping Campus",
  "大兴校区": "Daxing Campus",
  "主讲": "Speaker",
  "来源": "Source",
  "添加到日历": "Add to calendar",
  "收藏": "Save",
  "取消收藏": "Unsave",
  "已收藏": "Saved",
  "待定": "TBC",
  "日期": "Date",
  "已结束": "Ended",
  "进行中": "In progress",
  "今日举行": "Today",
  "学术讲座": "Academic talk",
  "时间见原文": "See original for time",
  "主讲人见原文": "See original for speaker",
  "地点见原文": "See original for venue",
  "见原文": "See original",
  "讲座标题待译": "Lecture title pending translation",
  "主讲人待译": "Speaker pending translation",
  "地点待译": "Venue pending translation",
  "时间待译": "Time pending translation",
  "单位名称待译": "Department name pending translation",
  "北京大学": "Peking University",
  "公开讲座公告": "Public lecture notices",
  "更新于 ": "Updated ",
  "暂无近期讲座": "No upcoming lectures",
  "试试其他日期，或浏览往期讲座。": "Try other dates or browse past lectures.",
  "查看该单位所有日期": "Show all dates for this department",
  "未找到匹配的讲座": "No matching lectures",
  "试试其他关键词或学科。": "Try another keyword or subject.",
  "还没有收藏": "No saved lectures yet",
  "点击讲座卡片右上角的收藏图标，即可在这里查看。": "Use the bookmark icon on a lecture card to save it here.",
  "当天暂无收录": "No lectures listed on this date",
  "本月暂无收录": "No lectures listed this month",
  "可以选择其他日期或月份。": "Choose another date or month.",
  "暂无即将举行的讲座": "No upcoming lectures",
  "暂无收录": "No lectures listed",
  "可访问下方院系网站查看公告。": "Visit the department websites below for announcements.",
  "切换到所有日期可浏览其余公告。": "Choose All dates to see other notices.",
  "查看所有日期": "Show all dates",
  "已取消收藏": "Removed from saved lectures",
  "已加入我的收藏": "Added to saved lectures",
  "已收藏到当前页面": "Saved for this session",
  "日期尚未确认，暂不能导入日历。": "A confirmed date is required to export this lecture.",
  "已生成日历文件，可导入系统日历。": "Calendar file ready to import.",
  "主讲：": "Speaker: ",
  "原文：": "Original notice: ",
  "持续关注燕园学术动态": "Lecture updates",
  "正在获取最新讲座…": "Checking for new lectures…",
  "每15分钟自动更新": "Automatically checks every 15 minutes",
  "正在更新…": "Updating…",
  "燕园学术动态": "Lecture updates",
  "当前展示已保存的讲座": "Showing the saved snapshot",
  "正在启动…": "Starting…",
  "连接更新服务失败，请重新启动实时版": "Could not reach the update service. Restart the local server.",
  "联网时自动检查公开来源": "Checks public sources while online",
  "后台定时采集公开来源": "Public sources are checked on a schedule",
  "更新服务暂不可用，正在显示已有公告": "Updates are unavailable. Showing saved notices.",
  "暂时无法加载讲座，请重试": "Could not load lectures. Please try again.",
  "正在加载往期公告…": "Loading the lecture archive…",
  "暂时无法加载往期公告": "Could not load the lecture archive",
  "重试加载往期公告": "Retry loading the archive",
};
const unitsEn = {
  "中文系": "Department of Chinese Language and Literature",
  "哲学系宗教学系": "Department of Philosophy and Religious Studies",
  "北大中文人": "PKU Chinese Language and Literature on WeChat",
  "北大公卫人": "PKU School of Public Health on WeChat",
  "北大国发院": "PKU National School of Development on WeChat",
  "北大物理人": "PKU School of Physics on WeChat",
  "爱国关天下": "PKU School of International Studies on WeChat",
  "PKU电子学人": "PKU School of Electronics on WeChat",
  "大信科": "PKU School of Electronics Engineering and Computer Science on WeChat",
  "法学院精彩活动": "PKU Law School Events",
  "法学院研究生会": "PKU Law School Graduate Student Association",
  "医学部研究生会": "PKU Health Science Center Graduate Student Association",
  "北京国际数学研究中心": "Beijing International Center for Mathematical Research",
  "材料科学与工程学院": "School of Materials Science and Engineering",
  "城市与环境学院": "College of Urban and Environmental Sciences",
  "创新创业学院": "School of Innovation and Entrepreneurship",
  "党委宣传部": "University Publicity Department",
  "地球与空间科学学院": "School of Earth and Space Sciences",
  "电子学院": "School of Electronics",
  "对外汉语教育学院": "School of Chinese as a Second Language",
  "法学院": "Law School",
  "歌剧研究院": "Academy of Opera",
  "工会": "University Staff Union",
  "工学院": "College of Engineering",
  "公共教学部": "General Education Department",
  "公共卫生学院": "School of Public Health",
  "光华管理学院": "Guanghua School of Management",
  "国际法学院": "School of Transnational Law",
  "国际关系学院": "School of International Studies",
  "国际合作部": "Office of International Relations",
  "国家发展研究院": "National School of Development",
  "海洋研究院": "Institute of Ocean Research",
  "化学与分子工程学院": "College of Chemistry and Molecular Engineering",
  "环境科学与工程学院": "College of Environmental Sciences and Engineering",
  "基础医学院": "School of Basic Medical Sciences",
  "计算机科学技术研究所": "Institute of Computer Science and Technology",
  "计算机学院": "School of Computer Science",
  "建筑与景观设计学院": "College of Architecture and Landscape Architecture",
  "教务长办公室": "Office of the Provost",
  "教育学院": "Graduate School of Education",
  "教育学院团研": "Education Student Organizations",
  "经济学院": "School of Economics",
  "考古文博学院": "School of Archaeology and Museology",
  "历史学系": "Department of History",
  "马克思主义学院": "School of Marxism",
  "默认学院": "General announcements",
  "前沿交叉学科研究院": "Academy for Advanced Interdisciplinary Studies",
  "人事部": "Office of Human Resources",
  "人文社会科学研究院": "Institute of Humanities and Social Sciences",
  "社会科学部": "Office of Social Sciences",
  "社会学系": "Department of Sociology",
  "生命科学学院": "School of Life Sciences",
  "实验室与设备管理部": "Office of Laboratory and Equipment Management",
  "数学科学学院": "School of Mathematical Sciences",
  "统计科学中心": "Center for Statistical Science",
  "图书馆": "University Library",
  "团委": "University Youth League",
  "外国语学院": "School of Foreign Languages",
  "物理学院": "School of Physics",
  "现代农学院": "School of Advanced Agricultural Sciences",
  "心理健康教育与咨询中心": "Student Counseling Center",
  "心理与认知科学学院": "School of Psychological and Cognitive Sciences",
  "新闻与传播学院": "School of Journalism and Communication",
  "信息管理系": "Department of Information Management",
  "信息科学技术学院": "School of Electronics Engineering and Computer Science",
  "学科建设办公室": "Office of Academic Development",
  "学生社团": "Student Organizations",
  "研究生院": "Graduate School",
  "燕京学堂": "Yenching Academy",
  "医学部": "Health Science Center",
  "艺术学院": "School of Arts",
  "元培学院": "Yuanpei College",
  "哲学系": "Department of Philosophy",
  "哲学系（宗教学系）": "Department of Philosophy and Religious Studies",
  "政府管理学院": "School of Government",
  "中国社会科学调查中心": "Institute of Social Science Survey",
  "中国语言文学系": "Department of Chinese Language and Literature",
  "全校讲座平台": "University Lecture Portal",
  "院系公众号": "Department WeChat accounts",
  "法学院公告索引": "Law School notice index",
};
let language = "zh-CN";
try {
  if (localStorage.getItem(languageKey) === "en") language = "en";
} catch { /* The toggle still works when storage is unavailable. */ }
if (linkParams.get("lang") === "en") language = "en";
if (linkParams.get("lang") === "zh") language = "zh-CN";
const isEnglish = () => language === "en";
const t = (value) => (isEnglish() ? english[value] || value : value);
const pendingTranslations = {
  title: "讲座标题待译",
  speaker: "主讲人待译",
  location: "地点待译",
  time: "时间待译",
};
const englishText = (value) => typeof value === "string" && value.trim() !== "" && !/\p{Script=Han}/u.test(value);

function englishUnitName(value, translated) {
  const defaultName = unitsEn[value] || unitsEn[value?.replace(/^北京大学/, "")] || english[value];
  if (defaultName) return defaultName;
  if (englishText(value)) return value;
  return englishText(translated) ? translated : "";
}

function unitName(value, translated) {
  if (!isEnglish()) return value;
  return englishUnitName(value, translated) || t("单位名称待译");
}

function eventUnitName(event, includePublisher = false) {
  if (includePublisher && event.publisher && event.publisher !== event.school) {
    return unitName(event.publisher, event.en?.publisher);
  }
  if (event.school) return unitName(event.school, event.en?.school);
  const source = sources.get(event.source);
  return unitName(source?.name || "北京大学", source?.nameEn);
}

function eventText(event, field, missing) {
  const original = field === "time" ? event.rawTime : event[field];
  if (!original) return t(missing);
  if (!isEnglish() || englishText(original)) return original;
  const translated = event.en?.[field];
  return englishText(translated) ? translated : t(pendingTranslations[field]);
}
const weekdayLabels = { "zh-CN": ["一", "二", "三", "四", "五", "六", "日"], en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] };

function applyInterfaceLanguage() {
  document.documentElement.lang = language;
  document.title = t("燕园讲坛 · 北京大学讲座索引");
  const nodes = [document, document.getElementById("lecture-template").content];
  for (const root of nodes) {
    for (const node of root.querySelectorAll("[data-i18n]")) node.textContent = t(node.dataset.i18n);
    for (const node of root.querySelectorAll("[data-photo-en]")) {
      node.textContent = isEnglish() ? node.dataset.photoEn : node.dataset.photoZh;
    }
    for (const attr of ["aria-label", "placeholder", "alt", "content"]) {
      for (const node of root.querySelectorAll(`[data-i18n-${attr}]`)) {
        node.setAttribute(attr, t(node.getAttribute(`data-i18n-${attr}`)));
      }
    }
  }
  document.querySelectorAll(".calendar-week span").forEach((node, index) => {
    node.textContent = weekdayLabels[language][index];
  });
  const toggle = document.getElementById("language-toggle");
  toggle.textContent = isEnglish() ? "Chinese" : "English";
  toggle.lang = "en";
  toggle.setAttribute("aria-label", isEnglish() ? "Switch to Chinese" : "Switch to English");
}

const byId = (id) => document.getElementById(id);
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupHeroGallery() {
  const photos = byId("hero-photos");
  const captions = byId("hero-photo-caption");
  let active = photos.querySelector("picture");
  const options = [active.cloneNode(true), ...byId("hero-photo-options").content.querySelectorAll("picture")];
  let pending;
  let position = 0;

  async function changePhoto(direction) {
    position = (position + direction + options.length) % options.length;
    pending?.remove();
    if (options[position].dataset.caption === active.dataset.caption) return;

    const next = options[position].cloneNode(true);
    const image = next.querySelector("img");
    image.removeAttribute("fetchpriority");
    next.classList.add("is-loading");
    next.setAttribute("aria-hidden", "true");
    pending = next;
    photos.append(next);
    try {
      await image.decode();
    } catch {
      next.remove();
      return;
    }
    if (!next.isConnected) return;

    image.alt = t(image.dataset.i18nAlt);
    captions.dataset.i18n = next.dataset.caption;
    captions.textContent = t(captions.dataset.i18n);
    const previous = active;
    active = next;
    pending = null;
    previous.setAttribute("aria-hidden", "true");
    next.removeAttribute("aria-hidden");
    next.classList.remove("is-loading");
    if (motionPreference.matches || !next.animate) {
      previous.remove();
      return;
    }
    const fade = next.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 460, easing: "ease-out",
    });
    fade.finished.then(() => previous.remove(), () => previous.remove());
  }

  byId("hero-photo-prev").addEventListener("click", () => changePhoto(-1));
  byId("hero-photo-next").addEventListener("click", () => changePhoto(1));
  byId("hero-gallery").hidden = false;
}

setupHeroGallery();

let data = window.YANYUAN_DATA || { updatedAt: null, events: [], sources: [] };
let events = data.events;
const sources = new Map(data.sources.map((source) => [source.id, source]));
const records = new Map(events.map((event) => [event.id, event]));
const topics = {
  math: "数学与计算",
  physics: "物理科学",
  economics: "经济与管理",
  humanities: "人文社科",
  interdisciplinary: "生命与交叉",
};
const statusLabels = { unknown: "日期待确认", upcoming: "即将举行", past: "已结束", ongoing: "进行中", today: "今日举行" };
const headings = {
  grid: ["讲座速览", "按时间与学科找到感兴趣的讲座"],
  calendar: ["讲座日历", "选择日期，查看当天的讲座安排"],
  saved: ["我的收藏", "已收藏的讲座保存在当前浏览器"],
};
let dateFormat;
let crawlFormat;
let monthFormat;
let shortMonthFormat;
function refreshDateFormats() {
  dateFormat = new Intl.DateTimeFormat(language, {
  timeZone: "Asia/Shanghai", year: "numeric", month: "long", day: "numeric", weekday: "long",
});
  crawlFormat = new Intl.DateTimeFormat(language, {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
  monthFormat = new Intl.DateTimeFormat(language, {
    timeZone: "Asia/Shanghai", month: "long", year: "numeric",
  });
  shortMonthFormat = new Intl.DateTimeFormat(language, {
    timeZone: "Asia/Shanghai", month: "short",
  });
}
refreshDateFormats();
applyInterfaceLanguage();
const bookmarkKey = "yanyuan-lectures.saved.v1";
const pageSize = 6;
const lectureGrid = byId("lecture-grid");
const calendar = byId("calendar-days");
const heroWeek = byId("hero-week");
const heroWeekRange = byId("hero-week-range");
const dialog = byId("lecture-dialog");
const searchInput = byId("lecture-search");
const period = byId("lecture-period");
const shareView = byId("share-view");
const shareDetail = byId("detail-share");
const viewControls = Array.from(document.querySelectorAll("[data-view]"));

function beijingDay(now = Date.now()) {
  return new Date(now + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function timeAt(date, clock) {
  return new Date(date + "T" + clock + ":00+08:00");
}

function validLinkDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number(value.slice(0, 4)) < 100) return "";
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : "";
}

function statusFor(event, now, today) {
  if (!event.date) return "unknown";
  if (event.date < today) return "past";
  if (event.date > today) return "upcoming";
  if (event.end && now >= timeAt(event.date, event.end).getTime()) return "past";
  if (event.start && now < timeAt(event.date, event.start).getTime()) return "upcoming";
  return event.end ? "ongoing" : "today";
}

function readBookmarks() {
  try {
    const saved = JSON.parse(localStorage.getItem(bookmarkKey) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

const started = Date.now();
const linkedDate = validLinkDate(linkParams.get("date") || "");
const linkedMonth = validLinkDate((linkParams.get("month") || "") + "-01").slice(0, 7);
const linkedPeriod = linkParams.get("period");
const linkedSubject = linkParams.get("subject");
let pendingLecture = (linkParams.get("lecture") || "").trim().slice(0, 128);
const state = {
  view: linkedDate || linkedMonth ? "calendar" : "grid",
  month: linkedDate.slice(0, 7) || linkedMonth || beijingDay(started).slice(0, 7),
  day: linkedDate,
  school: linkParams.get("school") || "",
  subject: Object.prototype.hasOwnProperty.call(topics, linkedSubject) ? linkedSubject : "all",
  period: ["upcoming", "past", "unknown"].includes(linkedPeriod) ? linkedPeriod : "all",
  bookmarks: readBookmarks(),
  limit: pageSize,
  offset: 0,
  archivePage: false,
};
searchInput.value = linkParams.get("q") || "";
let activeEvent = null;
let lastDetailTrigger = null;
let toastTimer = null;

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function makeIcon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const use = document.createElementNS(ns, "use");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", "#icon-" + name);
  svg.append(use);
  return svg;
}

function officialUrl(href) {
  try {
    const url = new URL(href);
    if (url.protocol === "https:" && (url.hostname.endsWith(".pku.edu.cn") || url.hostname === "mp.weixin.qq.com" || url.hostname === "pkuknow.cn")) return url.href;
  } catch {
    return "";
  }
  return "";
}

const unavailableCovers = new Set();
const campusPhotos = [...new Set([...document.querySelectorAll("[data-campus-photo]")].map((item) => item.dataset.campusPhoto))];
const coverPageSize = Math.max(pageSize, campusPhotos.length);
const visibleCampusPhotos = new Map();

function coverPattern(id) {
  let pattern = 0;
  for (const character of id) pattern = (Math.imul(pattern, 31) + character.charCodeAt(0)) >>> 0;
  return pattern;
}

function posterKey(url) {
  if (url.hostname === "mmbiz.qpic.cn") return url.origin + url.pathname.replace(/\/\d+$/, "");
  if (url.pathname === "/virtual_attach_file.vsb") return url.origin + url.pathname + "?afc=" + url.searchParams.get("afc");
  return url.origin + url.pathname;
}

function posterKeys(event, url) {
  const digest = event.posterDigest?.[url.href];
  return digest ? [posterKey(url), "image:" + digest] : [posterKey(url)];
}

function eventCoverKey(event) {
  const title = (event.en?.title || event.title || "").normalize("NFKC").toLowerCase()
    .replace(/^(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\s+\d+|\d+月\d+日)\s*[^:：]*[:：]\s*/iu, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
  return event.date && title.length >= 10 ? event.date + "|" + title : "";
}

function posterFor(event, detail = false, used = new Set()) {
  const choices = detail ? [event.poster, event.image] : [event.image, event.poster];
  for (const source of new Set(choices)) {
    if (!source || unavailableCovers.has(source)) continue;
    try {
      const url = new URL(source);
      if (url.protocol !== "https:" || url.username || url.password || url.port) continue;
      if (posterKeys(event, url).some((key) => used.has(key))) continue;
      if (url.hostname.endsWith(".pku.edu.cn") || ["pkuknow.cn", "www.pkuknow.cn", "mmbiz.qpic.cn"].includes(url.hostname)) return url;
    } catch { /* A malformed image address is ignored. */ }
  }
  return null;
}

function campusPicker() {
  const used = new Set();
  return (event) => {
    if (used.size === campusPhotos.length) return "";
    const start = coverPattern(event.id) % campusPhotos.length;
    for (let offset = 0; offset < campusPhotos.length; offset++) {
      const photo = campusPhotos[(start + offset) % campusPhotos.length];
      if (used.has(photo)) continue;
      used.add(photo);
      visibleCampusPhotos.set(event.id, photo);
      return photo;
    }
    return "";
  };
}

function showCover(visual, event, poster, getCampusPhoto, lazy = true) {
  visual.querySelector(".notice-cover")?.remove();
  const insertCover = (source, isCampus) => {
    if (!source) return;
    const image = make("img", "notice-cover");
    image.classList.toggle("campus-cover", isCampus);
    image.alt = "";
    image.loading = lazy ? "lazy" : "eager";
    if (lazy) image.fetchPriority = "low";
    image.decoding = "async";
    image.referrerPolicy = "no-referrer";
    image.addEventListener("load", () => image.classList.add("is-loaded"), {once: true});
    image.addEventListener("error", () => {
      const stillShown = image.parentNode === visual && visual.isConnected;
      image.remove();
      if (!isCampus && stillShown) {
        unavailableCovers.add(source);
        insertCover(getCampusPhoto(event), true);
      }
    }, {once: true});
    visual.prepend(image);
    image.src = source;
  };
  if (poster) insertCover(poster.href, false);
  else insertCover(getCampusPhoto(event), true);
}

function briefDate(date) {
  if (isEnglish()) return shortMonthFormat.format(timeAt(date, "00:00")) + " " + Number(date.slice(8));
  return Number(date.slice(5, 7)) + "月" + Number(date.slice(8, 10)) + "日";
}

function displayClock(event) {
  if (!event.start) return eventText(event, "time", "时间见原文");
  return event.start + (event.end ? "–" + event.end : "");
}

function setStatus(element, status) {
  element.dataset.status = status;
  element.textContent = t(statusLabels[status]);
}

function setBookmarkButton(button, event) {
  const isSaved = state.bookmarks.has(event.id);
  const action = isSaved ? t("取消收藏") : t("收藏");
  button.setAttribute("aria-pressed", String(isSaved));
  button.setAttribute("aria-label", action + " · " + eventText(event, "title", "学术讲座"));
  button.title = action;
  const label = button.querySelector("span");
  if (label) label.textContent = isSaved ? t("已收藏") : t("收藏");
}

function makeCard(event, status, poster, getCampusPhoto) {
  const card = byId("lecture-template").content.firstElementChild.cloneNode(true);
  card.dataset.subject = event.category;
  card.dataset.entry = event.id;
  showCover(card.querySelector(".card-visual"), event, poster, getCampusPhoto);
  card.querySelector(".card-day").textContent = event.date ? event.date.slice(8) : t("待定");
  card.querySelector(".card-month").textContent = event.date ? shortMonthFormat.format(timeAt(event.date, "00:00")) : t("日期");
  card.querySelector(".date-tile").setAttribute("aria-label", (event.date ? dateFormat.format(timeAt(event.date, "00:00")) : t("日期待确认")));
  card.querySelector(".topic-tag").textContent = t(topics[event.category]) || t("学术讲座");
  setStatus(card.querySelector(".event-status"), status);
  const title = card.querySelector(".card-original");
  title.textContent = eventText(event, "title", "学术讲座");
  title.title = title.textContent;
  const original = officialUrl(event.url);
  for (const link of [title, card.querySelector('.card-original-link')]) {
    if (original) link.href = original;
    else { link.removeAttribute('href'); if (link !== title) link.hidden = true; }
  }
  const speaker = card.querySelector(".card-speaker");
  speaker.textContent = eventText(event, "speaker", "主讲人见原文");
  speaker.title = speaker.textContent;
  card.querySelector(".card-time").textContent = displayClock(event);
  const location = card.querySelector(".card-location");
  location.textContent = eventText(event, "location", "地点见原文");
  location.title = location.textContent;
  card.querySelector(".card-source").textContent = eventUnitName(event);
  card.querySelector(".card-details").setAttribute("aria-label", t("查看详情") + " · " + title.textContent);
  setBookmarkButton(card.querySelector("[data-action='bookmark']"), event);
  return card;
}

function renderSubjects() {
  const filters = [["all", "全部学科"], ...Object.entries(topics).filter(([id]) => events.some((event) => event.category === id))];
  byId("subject-filters").replaceChildren(...filters.map(([id, label]) => {
    const button = make("button", "subject-filter", t(label));
    button.type = "button";
    button.dataset.filter = id;
    button.setAttribute("aria-pressed", String(id === state.subject));
    return button;
  }));
}

function renderSources() {
  const items = [];
  const electronics = [sources.get("ele"), sources.get("wx_electronics")].filter(Boolean);
  for (const source of sources.values()) {
    if (electronics.length === 2 && electronics.includes(source)) {
      if (source.id !== "ele") continue;
      const card = make("div", "source-card");
      const content = make("span");
      const links = make("small", "source-links");
      electronics.forEach((channel, index) => {
        const href = officialUrl(channel.url);
        if (!href) return;
        const link = make("a", "", t(index === 0 ? "学院官网" : "公众号公告索引"));
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        links.append(link);
      });
      content.append(make("strong", "", unitName("电子学院")), links);
      card.append(makeIcon("building"), content);
      items.push(card);
      continue;
    }
    const href = officialUrl(source.url);
    if (!href) continue;
    const link = make("a", "source-card");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const content = make("span");
    content.append(make("strong", "", unitName(source.name, source.nameEn)), make("small", "", t(source.channel)));
    link.append(makeIcon("building"), content);
    items.push(link);
  }
  byId("sources-list").replaceChildren(...items);
  byId("crawl-time").textContent = data.updatedAt ? t("更新于 ") + crawlFormat.format(new Date(data.updatedAt)) : "";
}

function renderCounts(statuses) {
  byId("stat-total").textContent = data.total ?? events.length;
  byId("stat-upcoming").textContent = Array.from(statuses.values()).filter((status) => status === "upcoming").length;
  byId("stat-sources").textContent = data.sources.filter((source) => source.count > 0).length;
  const count = byId("saved-count");
  const availableBookmarks = data.recent ? state.bookmarks.size : events.filter((event) => state.bookmarks.has(event.id)).length;
  count.textContent = availableBookmarks;
  count.hidden = availableBookmarks === 0;
}

function renderControls() {
  const [title, subtitle] = headings[state.view];
  byId("lecture-heading").textContent = t(title);
  byId("view-subtitle").textContent = t(subtitle);
  byId("calendar-panel").hidden = state.view !== "calendar";
  byId("period-control").hidden = state.view !== "grid";
  for (const control of viewControls) {
    const selected = control.dataset.view === state.view;
    if (control.matches("button")) {
      control.setAttribute("aria-pressed", String(selected));
    } else if (control.closest(".header-nav")) {
      if (selected) control.setAttribute("aria-current", "true");
      else control.removeAttribute("aria-current");
    }
  }
  for (const button of byId("subject-filters").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === state.subject));
  }
  period.value = state.period;
  if (shareView) shareView.hidden = state.view === "saved";
}

function matchesSearch(event, tokens) {
  if (!tokens.length) return true;
  const source = sources.get(event.source);
  const subject = topics[event.category];
  const lookup = [
    event.title, event.speaker, event.location, event.school, event.publisher, source?.name, subject, english[subject], event.date,
    englishUnitName(event.school, event.en?.school), englishUnitName(event.publisher, event.en?.publisher),
    englishUnitName(source?.name, source?.nameEn), event.en?.title, event.en?.speaker, event.en?.location,
  ].filter(Boolean).join(" ").normalize("NFKC").toLocaleLowerCase("zh-CN");
  return tokens.every((token) => lookup.includes(token));
}

function noticeCountLabel(count) {
  return isEnglish() ? ", " + count + (count === 1 ? " notice" : " notices") : "，" + count + " 条公告";
}

let heroWeekRevision;
function renderHeroWeek(today) {
  if (!heroWeek || !heroWeekRange) return;
  const start = Date.parse(today + "T00:00:00Z");
  const week = Array.from({length: 7}, (_, offset) => new Date(start + offset * 86400000));
  const dates = week.map((day) => day.toISOString().slice(0, 10));
  const counts = new Map(dates.map((date) => [date, 0]));
  for (const event of events) {
    if (counts.has(event.date)) counts.set(event.date, counts.get(event.date) + 1);
  }
  const available = Boolean(events.length);
  const selected = state.view === "calendar" ? state.day : "";
  const revision = [today, language, available, selected, ...counts.values()].join("|");
  if (revision === heroWeekRevision) return;
  heroWeekRevision = revision;
  const focusedDay = heroWeek.contains(document.activeElement) ? document.activeElement.dataset.day : "";
  heroWeekRange.textContent = briefDate(dates[0]) + " – " + briefDate(dates[6]);
  const buttons = dates.map((date, offset) => {
    const button = make("button", "hero-week-day");
    const weekday = weekdayLabels[language][(week[offset].getUTCDay() + 6) % 7];
    const count = counts.get(date);
    button.type = "button";
    button.dataset.day = date;
    if (count > 0) button.dataset.hasNotices = "true";
    if (date === today) button.setAttribute("aria-current", "date");
    button.setAttribute("aria-pressed", String(date === selected));
    button.setAttribute("aria-label", dateFormat.format(timeAt(date, "00:00")) + (available ? noticeCountLabel(count) : ""));
    button.append(
      make("span", "hero-week-weekday", isEnglish() ? weekday : "周" + weekday),
      make("span", "hero-week-date", String(week[offset].getUTCDate())),
      make("span", "hero-week-count", available ? String(count) : "–"),
    );
    button.addEventListener("click", () => {
      state.view = "calendar";
      state.month = date.slice(0, 7);
      state.day = date;
      state.school = "";
      state.subject = "all";
      searchInput.value = "";
      byId("school-filter").value = "";
      resetResultsPage();
      render();
      const lectures = byId("lectures");
      lectures.focus({preventScroll: true});
      lectures.scrollIntoView({block: "start"});
    });
    return button;
  });
  heroWeek.replaceChildren(...buttons);
  if (focusedDay) buttons.find((button) => button.dataset.day === focusedDay)?.focus({preventScroll: true});
}

function renderCalendar(matching, today) {
  const [year, month] = state.month.split("-").map(Number);
  const firstWeekday = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const numberOfEvents = new Map();
  for (const event of matching) numberOfEvents.set(event.date, (numberOfEvents.get(event.date) || 0) + 1);
  const buttons = Array.from({ length: firstWeekday }, () => {
    const space = make("span");
    space.setAttribute("aria-hidden", "true");
    return space;
  });
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = state.month + "-" + String(day).padStart(2, "0");
    const button = make("button", "", String(day));
    button.type = "button";
    button.dataset.day = date;
    button.setAttribute("aria-pressed", String(state.day === date));
    const count = numberOfEvents.get(date) || 0;
    button.setAttribute("aria-label", dateFormat.format(timeAt(date, "00:00")) + noticeCountLabel(count));
    if (count) button.append(make("span", "calendar-count", isEnglish() ? String(count) : count + " 条"));
    if (date === today) button.setAttribute("aria-current", "date");
    buttons.push(button);
  }
  const focusedDay = calendar.contains(document.activeElement) ? document.activeElement.dataset.day : "";
  calendar.replaceChildren(...buttons);
  if (focusedDay) calendar.querySelector("[data-day='" + focusedDay + "']")?.focus({ preventScroll: true });
  byId("calendar-month").textContent = monthFormat.format(timeAt(state.month + "-01", "00:00"));
}

function renderEmpty(count, tokens) {
  const empty = byId("empty-state");
  empty.hidden = count > 0;
  if (count > 0) return;
  const hasFilters = tokens.length > 0 || state.subject !== "all" || !!state.school;
  const header = byId("empty-title");
  const message = byId("empty-message");
  const reset = byId("reset-filters");
  if (state.school && state.view === 'grid' && state.period === 'upcoming') {
    header.textContent = t('暂无近期讲座');
    message.textContent = t("试试其他日期，或浏览往期讲座。");
    reset.hidden = false; reset.textContent = t('查看该单位所有日期');
    return;
  }
  reset.hidden = !hasFilters && (state.view !== "grid" || state.period === "all");
  if (hasFilters) {
    header.textContent = t("未找到匹配的讲座");
    message.textContent = t("试试其他关键词或学科。");
  } else if (state.view === "saved") {
    header.textContent = t("还没有收藏");
    message.textContent = t("点击讲座卡片右上角的收藏图标，即可在这里查看。");
  } else if (state.view === "calendar") {
    header.textContent = state.day ? t("当天暂无收录") : t("本月暂无收录");
    message.textContent = t("可以选择其他日期或月份。");
  } else {
    header.textContent = state.period === "upcoming" ? t("暂无即将举行的讲座") : t("暂无收录");
    message.textContent = state.period === "all" ? t("可访问下方院系网站查看公告。") : t("切换到所有日期可浏览其余公告。");
    reset.textContent = t("查看所有日期");
  }
  if (hasFilters) reset.textContent = t("清除筛选");
}

function render() {
  const now = Date.now();
  const today = beijingDay(now);
  const statuses = new Map(events.map((event) => [event.id, statusFor(event, now, today)]));
  const tokens = searchInput.value.normalize("NFKC").toLocaleLowerCase("zh-CN").trim().split(/\s+/).filter(Boolean);
  const matches = events.filter((event) => (
    (!state.school || event.school === state.school) && (state.subject === "all" || event.category === state.subject) && matchesSearch(event, tokens)
  ));
  let results;
  if (state.view === "calendar") {
    const monthEvents = matches.filter((event) => event.date.startsWith(state.month));
    renderCalendar(monthEvents, today);
    results = monthEvents.filter((event) => !state.day || state.day === event.date);
  } else if (state.view === "saved") {
    results = matches.filter((event) => state.bookmarks.has(event.id)).reverse();
  } else if (state.period === "upcoming") {
    results = matches.filter((event) => ["upcoming","today","ongoing"].includes(statuses.get(event.id)));
  } else if (state.period === "unknown") {
    results = matches.filter(event => !event.date);
  } else if (state.period === "past") {
    results = matches.filter((event) => statuses.get(event.id) === "past").reverse();
  } else {
    results = matches.filter((event) => statuses.get(event.id) !== "past")
      .concat(matches.filter((event) => statuses.get(event.id) === "past").reverse());
  }
  const loadingArchive = wantsArchive();
  if (state.offset >= results.length) state.offset = Math.max(0, Math.floor((results.length - 1) / coverPageSize) * coverPageSize);
  const visible = results.slice(state.offset, state.offset + Math.min(state.limit, coverPageSize));
  const shownIds = new Set(Array.from(lectureGrid.children, (card) => card.dataset.entry));
  const focusedCard = lectureGrid.contains(document.activeElement) ? document.activeElement.closest("[data-entry]") : null;
  const focusedAction = focusedCard ? document.activeElement.dataset.action : null;
  visibleCampusPhotos.clear();
  const pickCampusPhoto = campusPicker();
  const usedPosters = new Set();
  const usedEvents = new Set();
  let entrant = 0;
  lectureGrid.replaceChildren(...visible.map((event) => {
    const lectureKey = eventCoverKey(event);
    const poster = !usedEvents.has(lectureKey) ? posterFor(event, false, usedPosters) : null;
    if (poster) {
      for (const key of posterKeys(event, poster)) usedPosters.add(key);
      if (lectureKey) usedEvents.add(lectureKey);
    }
    const card = makeCard(event, statuses.get(event.id), poster, pickCampusPhoto);
    if (!shownIds.has(event.id) && entrant < 6) {
      card.classList.add("is-entering");
      card.style.setProperty("--enter-delay", `${entrant++ * 38}ms`);
    }
    return card;
  }));
  const basicList = byId("static-lectures");
  if (basicList && events.length) basicList.hidden = true;
  if (focusedCard && focusedAction) {
    const next = lectureGrid.querySelector("[data-entry='" + CSS.escape(focusedCard.dataset.entry) + "'] [data-action='" + CSS.escape(focusedAction) + "']");
    (next || byId("lectures")).focus({ preventScroll: true });
  }

  renderControls();
  renderCounts(statuses);
  renderHeroWeek(today);
  renderEmpty(loadingArchive ? Math.max(1, results.length) : results.length, tokens);
  const labels = [];
  if (state.day && state.view === "calendar") labels.push(briefDate(state.day));
  const total = !loadingArchive && data.recent && state.view === "grid" && state.period === "all" ? data.total : results.length;
  if (loadingArchive) labels.push(t(archiveFailed ? "暂时无法加载往期公告" : "正在加载往期公告…"));
  else labels.push(isEnglish() ? total + (total === 1 ? " notice" : " notices") : "共 " + total + " 条公告");
  if (visible.length && visible.length < total) {
    if (state.offset || state.limit >= coverPageSize) {
      const range = (state.offset + 1) + "–" + (state.offset + visible.length);
      labels.push(isEnglish() ? "Showing " + range : "已显示第 " + range + " 条");
    } else {
      labels.push(isEnglish() ? "Showing " + visible.length : "已显示 " + visible.length + " 条");
    }
  }
  byId("results-label").textContent = labels.join(" · ");
  byId("clear-day").hidden = !(state.view === "calendar" && state.day);
  byId("previous-results").hidden = !state.offset;
  const more = byId("show-more");
  more.hidden = loadingArchive ? !archiveFailed : state.offset + visible.length >= total;
  more.textContent = t(loadingArchive && archiveFailed ? "重试加载往期公告" : state.limit >= coverPageSize ? "下一页" : "加载更多");
  if (activeEvent) setStatus(byId("detail-status"), statuses.get(activeEvent.id));
  if (loadingArchive && !archiveFailed) void pollLive(false, true);
}

function resetResultsPage() {
  state.offset = 0;
  state.limit = pageSize;
  state.archivePage = false;
}

function switchView(view, control) {
  if (state.view !== view && view === "saved") {
    state.subject = "all";
    searchInput.value = "";
  }
  state.view = view;
  resetResultsPage();
  render();
  if (control.matches(".my-saved")) {
    byId("lectures").focus({ preventScroll: true });
    byId("lectures").scrollIntoView();
  }
}

function announce(message) {
  if (dialog.open) {
    const feedback = byId("detail-feedback");
    feedback.textContent = message;
    feedback.hidden = false;
    return;
  }
  const toast = byId("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
}

async function shareLink(lecture = null) {
  const url = new URL(onlineMode && /^https?:$/.test(location.protocol)
    ? location.href : "https://chenjunxixixixi.github.io/yanyuan-lectures/");
  url.search = "";
  url.hash = "lectures";
  const params = url.searchParams;
  params.set("lang", isEnglish() ? "en" : "zh");
  if (lecture) {
    params.set("lecture", lecture.id);
  } else {
    if (state.view === "calendar") params.set(state.day ? "date" : "month", state.day || state.month);
    if (state.view === "grid" && state.period !== "all") params.set("period", state.period);
    if (state.school) params.set("school", state.school);
    if (state.subject !== "all") params.set("subject", state.subject);
    if (searchInput.value.trim()) params.set("q", searchInput.value.trim());
  }
  const title = lecture ? eventText(lecture, "title", "学术讲座") : t("燕园讲坛");
  if (navigator.share) {
    try {
      await navigator.share({title, url: url.href});
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url.href);
    announce(t("链接已复制"));
  } catch {
    window.prompt(t("复制此链接"), url.href);
  }
}

function openLinkedLecture(complete) {
  if (!pendingLecture) return;
  const record = records.get(pendingLecture);
  if (record) {
    pendingLecture = "";
    if (!dialog.open) {
      const detailButton = [...lectureGrid.children].find((card) => card.dataset.entry === record.id)?.querySelector("[data-action='detail']");
      openDetail(record, detailButton);
    }
  } else if (complete) {
    pendingLecture = "";
    announce(t("未找到分享的讲座"));
  }
}

function toggleBookmark(event) {
  const saved = state.bookmarks.has(event.id);
  if (saved) state.bookmarks.delete(event.id);
  else state.bookmarks.add(event.id);
  let message = saved ? t("已取消收藏") : t("已加入我的收藏");
  try {
    localStorage.setItem(bookmarkKey, JSON.stringify([...state.bookmarks]));
  } catch {
    message = saved ? t("已取消收藏") : t("已收藏到当前页面");
  }
  render();
  if (activeEvent) setBookmarkButton(byId("detail-bookmark"), activeEvent);
  announce(message);
}

const campusDetails = {
  yanyuan: ["燕园校区", "https://isdplus.pku.edu.cn/ORIENTATION/zwb/cyxx1/bjdxyyxqdt.htm"],
  shenzhen: ["深圳研究生院", "https://www.phbs.pku.edu.cn/xygk/xyfw.htm"],
  chengzeyuan: ["承泽园"],
  "health-science": ["医学部"],
  changping: ["昌平校区"],
  daxing: ["大兴校区"],
};

function renderAttendance(event) {
  const registration = officialUrl(event.registration);
  const registrationNotice = event.registrationInNotice ? officialUrl(event.url) : "";
  const register = byId("detail-register");
  register.hidden = !(registration || registrationNotice);
  byId("detail-register-label").textContent = t(registration ? "报名 ↗" : "报名见原文 ↗");
  if (!register.hidden) register.href = registration || registrationNotice;
  else register.removeAttribute("href");

  const [campus, map] = Object.prototype.hasOwnProperty.call(campusDetails, event.campus) ? campusDetails[event.campus] : [];
  const building = isEnglish() ? event.buildingEn : event.building;
  const label = [campus ? t(campus) : "", building].filter(Boolean).join(" · ");
  byId("detail-campus").textContent = label;
  byId("detail-campus-row").hidden = !label;
  const campusMap = byId("detail-map");
  campusMap.hidden = !map;
  if (map) campusMap.href = map;
  else campusMap.removeAttribute("href");
}

function renderDetail(event) {
  showCover(byId("detail-visual"), event, posterFor(event, true),
    (record) => visibleCampusPhotos.get(record.id) || campusPhotos[coverPattern(record.id) % campusPhotos.length], false);
  dialog.dataset.subject = event.category;
  byId("detail-topic").textContent = t(topics[event.category]) || t("学术讲座");
  const now = Date.now();
  setStatus(byId("detail-status"), statusFor(event, now, beijingDay(now)));
  byId("detail-title").textContent = eventText(event, "title", "学术讲座");
  byId("detail-when").textContent = (event.date ? dateFormat.format(timeAt(event.date, "00:00")) : t("日期待确认")) + " · " + displayClock(event);
  byId("detail-location").textContent = eventText(event, "location", "地点见原文");
  byId("detail-speaker").textContent = eventText(event, "speaker", "主讲人见原文");
  byId("detail-source").textContent = eventUnitName(event, true);
  renderAttendance(event);
  const link = byId("detail-original");
  const href = officialUrl(event.url);
  link.href = href;
  link.hidden = !href;
  byId("detail-feedback").hidden = true;
  setBookmarkButton(byId("detail-bookmark"), event);
  byId("detail-ics").disabled = !event.date;
}

function openDetail(event, button) {
  activeEvent = event;
  lastDetailTrigger = button;
  renderDetail(event);
  dialog.showModal();
}

function icsDate(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function icsText(text) {
  return String(text).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/[,;]/g, "\\$&");
}

function foldLine(line) {
  const encoder = new TextEncoder();
  let folded = "";
  let bytes = 0;
  for (const char of line) {
    const length = encoder.encode(char).length;
    if (bytes + length > 75) {
      folded += "\r\n ";
      bytes = 1;
    }
    folded += char;
    bytes += length;
  }
  return folded;
}

function exportEvent(event) {
  if (!event.date) return announce(t("日期尚未确认，暂不能导入日历。"));
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Yanyuan Lectures//Campus Lecture Index//" + (isEnglish() ? "EN" : "ZH-CN"),
    "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:" + event.id + "@yanyuan-lectures",
    "DTSTAMP:" + icsDate(new Date()),
    "SUMMARY:" + icsText(eventText(event, "title", "学术讲座")),
  ];
  if (event.start) {
    lines.push("DTSTART:" + icsDate(timeAt(event.date, event.start)));
    if (event.end) lines.push("DTEND:" + icsDate(timeAt(event.date, event.end)));
  } else {
    lines.push("DTSTART;VALUE=DATE:" + event.date.replace(/-/g, ""));
  }
  if (event.location) lines.push("LOCATION:" + icsText(eventText(event, "location", "地点见原文")));
  const description = [event.speaker ? t("主讲：") + eventText(event, "speaker", "主讲人见原文") : "", t("原文：") + event.url].filter(Boolean).join("\n");
  lines.push("DESCRIPTION:" + icsText(description), "URL:" + event.url, "END:VEVENT", "END:VCALENDAR");
  const file = new Blob([lines.map(foldLine).join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = make("a");
  link.href = url;
  link.download = (isEnglish() ? "Yanyuan-" : "燕园讲坛-") + event.date + "-" + event.id.slice(0, 6) + ".ics";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  announce(t("已生成日历文件，可导入系统日历。"));
}

function moveMonth(delta) {
  const [year, month] = state.month.split("-").map(Number);
  state.month = new Date(Date.UTC(year, month - 1 + delta, 1)).toISOString().slice(0, 7);
  state.day = "";
  resetResultsPage();
  render();
}

for (const control of viewControls) {
  control.addEventListener("click", () => switchView(control.dataset.view, control));
}
searchInput.addEventListener("input", () => { resetResultsPage(); render(); });
period.addEventListener("change", () => { state.period = period.value; resetResultsPage(); render(); });
byId("subject-filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.subject = button.dataset.filter;
  resetResultsPage();
  render();
});
byId("previous-month").addEventListener("click", () => moveMonth(-1));
byId("next-month").addEventListener("click", () => moveMonth(1));
byId("current-month").addEventListener("click", () => {
  state.day = beijingDay();
  state.month = state.day.slice(0, 7);
  resetResultsPage();
  render();
});
calendar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day]");
  if (!button) return;
  state.day = button.dataset.day === state.day ? "" : button.dataset.day;
  resetResultsPage();
  render();
});
byId("clear-day").addEventListener("click", () => { state.day = ""; resetResultsPage(); render(); });
byId("reset-filters").addEventListener("click", () => {
  if (state.school && state.view === 'grid' && state.period === 'upcoming') {
    state.period='all';state.subject='all';searchInput.value='';resetResultsPage();render();return;
  }
  const hadFilters = searchInput.value.trim() || state.subject !== "all";
  searchInput.value = "";
  state.subject = "all";
  state.school = ""; byId("school-filter").value = "";
  if (!hadFilters && state.view === "grid") state.period = "all";
  resetResultsPage();
  render();
  searchInput.focus();
});
byId("show-more").addEventListener("click", async () => {
  if (archiveMode && state.view === "grid" && state.period === "all") state.archivePage = true;
  if (wantsArchive()) {
    const retrying = archiveFailed;
    const loadMore = state.archivePage;
    archiveFailed = false;
    await pollLive(false, true);
    if (archiveFailed || retrying || !loadMore || !state.archivePage || wantsArchive()) return;
  }
  const isNextPage = state.limit >= coverPageSize;
  const nextIndex = isNextPage ? 0 : state.limit;
  if (isNextPage) state.offset += coverPageSize;
  state.limit = isNextPage ? coverPageSize : Math.min(state.limit + pageSize, coverPageSize);
  render();
  lectureGrid.children[nextIndex]?.querySelector("[data-action='detail']")?.focus();
});
byId("previous-results").addEventListener("click", () => {
  state.offset = Math.max(0, state.offset - coverPageSize);
  state.limit = coverPageSize;
  render();
  lectureGrid.children[0]?.querySelector("[data-action='detail']")?.focus();
});
lectureGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const record = records.get(button.closest("[data-entry]").dataset.entry);
  if (button.dataset.action === "detail") openDetail(record, button);
  else toggleBookmark(record);
});
byId("detail-bookmark").addEventListener("click", () => toggleBookmark(activeEvent));
byId("detail-ics").addEventListener("click", () => exportEvent(activeEvent));
shareView?.addEventListener("click", () => shareLink());
if (shareDetail) {
  shareDetail.hidden = false;
  shareDetail.addEventListener("click", () => { if (activeEvent) return shareLink(activeEvent); });
}
dialog.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  const card = lectureGrid.querySelector("[data-entry='" + CSS.escape(activeEvent.id) + "'] [data-action='detail']");
  const control = lastDetailTrigger?.isConnected ? lastDetailTrigger : card || byId("lectures");
  control.focus({ preventScroll: true });
  activeEvent = null;
  lastDetailTrigger = null;
});
window.addEventListener("storage", (event) => {
  if (event.key === bookmarkKey || event.key === null) {
    state.bookmarks = readBookmarks();
    render();
    if (activeEvent) setBookmarkButton(byId("detail-bookmark"), activeEvent);
  }
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) render();
});

function refreshSchools(){
  const select = byId("school-filter");
  const names = new Map(Object.entries(data.schools || {}).map(([school, value]) => [school, unitName(school, value)]));
  for (const event of events) {
    if (!names.has(event.school) || event.en?.school) names.set(event.school, unitName(event.school, event.en?.school));
  }
  const options = Array.from(names.entries()).sort((a, b) => a[1].localeCompare(b[1], language));
  select.replaceChildren(
    new Option(t("全部学院 / 单位"), ""),
    ...options.map(([value, label]) => new Option(label, value)),
  );
  select.value = state.school;
}
byId('school-filter').addEventListener('change',e=>{
  state.school=e.target.value;state.subject='all';state.day='';resetResultsPage();
  renderSubjects();render();
});
let languageMotion = [];
byId("language-toggle").addEventListener("click", () => {
  language = isEnglish() ? "zh-CN" : "en";
  try { localStorage.setItem(languageKey, language); } catch { /* Session-only preference. */ }
  refreshDateFormats();
  applyInterfaceLanguage();
  refreshSchools();
  renderSubjects();
  renderSources();
  render();
  if (activeEvent) renderDetail(activeEvent);
  byId("toast").hidden = true;
  renderLiveState();
  languageMotion.forEach((animation) => animation.cancel());
  if (motionPreference.matches) return;
  const surfaces = document.querySelectorAll(".hero-copy, .hero-overview, #hero-photo-caption, .explorer, #sources, .site-footer, .header-nav");
  languageMotion = Array.from(surfaces, (surface) => surface.animate?.([
    { opacity: 0.55, transform: "translateY(5px)" },
    { opacity: 1, transform: "translateY(0)" },
  ], { duration: 330, easing: "cubic-bezier(.2,.65,.3,1)", id: "language-change" })).filter(Boolean);
});

function applyLive(snapshot){
  data=snapshot;events=data.events;
  sources.clear();data.sources.forEach(s=>sources.set(s.id,s));records.clear();events.forEach(e=>records.set(e.id,e));
  if(activeEvent && records.has(activeEvent.id)) activeEvent=records.get(activeEvent.id);
  refreshSchools();renderSubjects();renderSources();render();
  if (activeEvent) renderDetail(activeEvent);
}
let version=data.updatedAt;
let serverVersion;
const onlineMode = Boolean(window.YANYUAN_HOSTED);
const scheduledMode = Boolean(window.YANYUAN_SCHEDULED);
const archiveMode = Boolean(window.YANYUAN_RECENT_URL);
const mirrorFeed = window.YANYUAN_MIRROR_FEED;
let onlineRevision = "";
let polling = false;
let archiveFailed = false;
let liveState = data.recent && data.updatedAt && events.length
  ? (window.LECTURE_DATA.online_sources?.length ? "idle" : "error") : "connecting";

function wantsArchive() {
  if (!archiveMode || (!data.recent && events.length)) return false;
  if ((pendingLecture && !records.has(pendingLecture)) || state.archivePage) return true;
  if (state.view === "calendar") {
    // Every dated talk today or later is already present in the recent snapshot.
    return !state.day || state.day < beijingDay();
  }
  return Boolean(searchInput.value.trim() || state.view === "saved" || state.period === "unknown"
    || state.period === "past" || (state.period === "all" && (state.school || state.subject !== "all")));
}

async function fetchSnapshot(url, options, archive) {
  const response = await fetch(url, options);
  if (response.status === 304) return null;
  if (!response.ok) throw Error();
  const payload = await response.json();
  const snapshot = window.convertLectureData(payload);
  if (!snapshot.updatedAt || !snapshot.events.length || !snapshot.sources.length || (archive && snapshot.recent)) throw Error();
  return { snapshot, nextRevision: response.headers.get("ETag") || "", sourcesOnline: Array.isArray(payload.online_sources) && payload.online_sources.length > 0 };
}

async function fetchMirrorSnapshot(url, archive) {
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 5000);
  try {
    const upstream = new URL(url.replace(/^\.\//, ""), mirrorFeed);
    const result = await fetchSnapshot(upstream.href, {cache: "no-cache", signal: controller.signal}, archive);
    return result && Date.parse(result.snapshot.updatedAt) >= (Date.parse(version) || 0) ? result : null;
  } catch {
    return null;
  } finally {
    clearTimeout(deadline);
  }
}

function renderLiveState() {
  const onlineError = events.length ? "更新服务暂不可用，正在显示已有公告" : "暂时无法加载讲座，请重试";
  const labels = {
    connecting: ["正在连接更新服务", "", "立即更新", true],
    idle: ["持续关注燕园学术动态", scheduledMode ? "后台定时采集公开来源" : onlineMode ? "联网时自动检查公开来源" : "每15分钟自动更新", "立即更新", false],
    running: ["持续关注燕园学术动态", "正在获取最新讲座…", "正在更新…", true],
    offline: ["燕园学术动态", "当前展示已保存的讲座", "立即更新", true],
    starting: ["持续关注燕园学术动态", "正在获取最新讲座…", "正在启动…", true],
    error: ["燕园学术动态", onlineMode ? onlineError : "连接更新服务失败，请重新启动实时版", "立即更新", false],
  };
  const [title, progress, button, disabled] = labels[liveState];
  byId("live-panel").dataset.state = liveState;
  byId("live-label").textContent = t(title);
  byId("live-progress").textContent = t(progress);
  byId("live-refresh").textContent = t(scheduledMode && button === "立即更新" ? "刷新列表" : button);
  byId("live-refresh").disabled = disabled;
}

async function pollLive(force = false, archive = false) {
  if (polling) return;
  polling = true;
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 25000);
  try {
    if (window.YANYUAN_OFFLINE || !/^https?:$/.test(location.protocol)) throw Error();
    if (archive) render();
    let status = {};
    if (!onlineMode) {
      const response = await fetch("/api/status", {cache: "no-store", signal: controller.signal});
      if (!response.ok) throw Error();
      status = await response.json();
      liveState = status.running ? "running" : "idle";
      if (status.version && status.version === serverVersion && !force) return;
    }
    const useRecent = archiveMode && !archive && (data.recent || !events.length);
    const fullUrl = window.YANYUAN_DATA_URL || "/api/data";
    const headers = onlineMode && onlineRevision && !force && !archive ? {"If-None-Match": onlineRevision} : {};
    const options = {cache: "no-store", headers, signal: controller.signal};
    const url = useRecent ? window.YANYUAN_RECENT_URL : fullUrl;
    let result;
    try {
      if (mirrorFeed) result = await fetchMirrorSnapshot(url, !useRecent);
      if (!result) result = await fetchSnapshot(url, options, !useRecent);
    } catch (error) {
      if (!useRecent || events.length || controller.signal.aborted) throw error;
      result = await fetchSnapshot(fullUrl, {...options, headers: {}}, true);
    }
    if (!result) return;
    const {snapshot, nextRevision, sourcesOnline} = result;
    // Keep the current catalog when an older CDN response arrives after a newer one.
    if (Date.parse(snapshot.updatedAt) < Date.parse(version)) {
      if (archive) throw Error();
      if (onlineMode) liveState = "idle";
      return;
    }
    const changed = snapshot.updatedAt !== version || (onlineMode
      ? nextRevision !== onlineRevision
      : status.version !== serverVersion);
    if (force || changed || archive) {
      unavailableCovers.clear();
      applyLive(snapshot);
      version = snapshot.updatedAt;
    }
    openLinkedLecture(!snapshot.recent);
    if (!data.recent) archiveFailed = false;
    if (onlineMode) {
      onlineRevision = nextRevision;
      liveState = sourcesOnline ? "idle" : "error";
    }
    serverVersion = status.version;
  } catch {
    if (archive) archiveFailed = true;
    else {
      onlineRevision = "";
      liveState = onlineMode ? "error" : "offline";
    }
  } finally {
    clearTimeout(deadline);
    polling = false;
    renderLiveState();
    if (archive && archiveFailed) render();
    if (!archive && wantsArchive() && !archiveFailed) void pollLive(false, true);
  }
}

byId("live-refresh").addEventListener("click", async () => {
  if (polling) return;
  liveState = "starting";
  renderLiveState();
  if (onlineMode) {
    await pollLive(true);
    renderLiveState();
    return;
  }
  try {
    const response = await fetch("/api/update", {method: "POST", headers: {"X-Lecture-Client": "1"}});
    if (!response.ok) throw Error();
    await pollLive();
  } catch {
    liveState = "error";
    renderLiveState();
  }
});
applyLive(data);
renderLiveState();
openLinkedLecture(!data.recent && (events.length > 0 || window.YANYUAN_OFFLINE));
if (!data.recent || !events.length || !data.updatedAt) pollLive();
if (/^https?:$/.test(location.protocol) && !window.YANYUAN_OFFLINE) {
  setInterval(() => { if (!document.hidden) pollLive(); }, onlineMode ? 60000 : 3000);
}
