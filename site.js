function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

document.querySelector("#about-lead").textContent = portfolio.aboutLead;
document.querySelector("#about-body").textContent = portfolio.aboutBody;

for (const [selector, items] of [["#tool-list", portfolio.tools], ["#service-list", portfolio.services]]) {
  document.querySelector(selector).append(...items.map(item => element("li", "", item)));
}

const workList = document.querySelector("#work-list");

for (const [index, work] of portfolio.works.entries()) {
  const number = String(index + 1).padStart(2, "0");
  const card = element("article", "work");
  const frame = element("div", "video-frame");
  const label = element("div", "work-meta", "WORK " + number);
  label.append(element("span", "", "9:16"));
  const details = element("dl");

  if (work.video) {
    const video = element("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    video.setAttribute("aria-label", work.title);
    if (work.poster) video.poster = work.poster;
    const status = element("p", "video-error");
    status.setAttribute("role", "status");
    video.addEventListener("error", () => {
      status.textContent = "動画を読み込めません。ファイル名と保存場所をご確認ください。";
    });
    video.src = work.video;
    frame.append(video, status);
  } else {
    const preview = element("div", "video-placeholder");
    const motif = element("span", "work-motif");
    motif.setAttribute("aria-hidden", "true");
    preview.append(motif, element("span", "video-state", "動画準備中"));
    frame.append(preview);
  }

  for (const [term, description] of [["制作目的・コンセプト", work.concept], ["使用ツール", work.tools], ["工夫したポイント", work.detail]]) {
    details.append(element("dt", "", term), element("dd", "", description));
  }
  card.append(label, frame, element("h3", "", work.title), details);
  workList.append(card);
}

const contact = document.querySelector("#contact-action");
const email = portfolio.contactEmail.trim();
if (email) {
  const link = element("a", "button", "メールで相談する");
  link.href = "mailto:" + email;
  contact.append(link);
} else {
  contact.append(element("p", "contact-status", "連絡先は準備中です"));
}

