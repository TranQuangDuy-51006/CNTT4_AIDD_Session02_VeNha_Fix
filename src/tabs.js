/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const status = typeof current === "string" ? current.trim().toLowerCase() : "";
  const selected = ["all", "active", "done"].includes(status) ? status : "all";
  const doneCount = tasks.filter((task) => task.done === true).length;
  const tabs = [
    { status: "all", label: `Tất cả (${tasks.length})` },
    { status: "active", label: `Đang làm (${tasks.length - doneCount})` },
    { status: "done", label: `Đã xong (${doneCount})` },
  ];

  return tabs.map((tab) => (tab.status === selected ? `[${tab.label}]` : tab.label)).join(" · ");
}
module.exports = { renderTabs };
