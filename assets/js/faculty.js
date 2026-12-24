// Keep announcements from this month and the preceding five months visible.
const older = document.getElementById("older");
if (older) {
  const now = new Date();
  const cutoff = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const summary = older.querySelector("summary");
  const rows = Array.from(document.querySelectorAll("#home .news"));
  const recent = [], archive = [];
  for (const row of rows) {
    const [year, month] = row.querySelector("time").dateTime.split("-").map(Number);
    (new Date(year, month - 1, 1) >= cutoff ? recent : archive).push(row);
  }
  // Keep the heading useful even during a long gap between updates.
  if (!recent.length) recent.push(...archive.splice(0, 3));
  older.before(...recent);
  summary.after(...archive);
  older.hidden = !archive.length;
}

const buttons = document.querySelectorAll("#research .tools button");
const lists = document.querySelectorAll("#research .list");
buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    buttons.forEach((item, i) => {
      item.setAttribute("aria-pressed", String(i === index));
      lists[i].hidden = i !== index;
    });
  });
});
