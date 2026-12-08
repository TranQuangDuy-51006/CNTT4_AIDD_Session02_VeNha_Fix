# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ                                                | Tệp agent đổi    | Kết quả npm test                                               | Quyết định | Lý do và bằng chứng                                                                                                                                                                                                                                                                                                   |
| ---- | ---- | --------------------- | ----------------------------------------------------- | ---------------- | -------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | A    | `c0b3e16`             | General-purpose coding agent (không phải Claude Code) | `src/filters.js` | tests 7, pass 0, fail 7 (`ERR_TAP_LEXER_ERROR`, Node v18.14.0) | Giữ        | Diff chỉ đổi thân `filterByStatus`; `node test/status.test.js` cho tests 3, pass 3, fail 0; kiểm tra thêm `Done`, `ACTIVE`, status không truyền/null/số, giá trị done không chuẩn và mảng kết quả mới đều qua. `npm test` lỗi parser tiếng Việt ở cả baseline, không phải lỗi assertion của A.                        |
| 2    | B    | `096a6e7`             | General-purpose coding agent (không phải Claude Code) | `src/report.js`  | tests 7, pass 0, fail 7 (`ERR_TAP_LEXER_ERROR`, Node v18.14.0) | Giữ        | Diff chỉ đổi thân `countOverdueByAssignee`; `node test/report.test.js` cho tests 2, pass 2, fail 0; kiểm tra thêm tên trim/trống, đúng ngày không quá hạn, không có hạn, chuỗi `'false'` còn chưa xong, `now` lỗi và không có việc quá hạn đều qua. Lỗi `npm test` giống baseline: TAP parser lỗi khi đọc tiếng Việt. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Implement assignment Part A in `/Users/tranduykhanh/Downloads/Bai thuc hanh ve nha/starter/todo-sprint/src/filters.js` only. Requirements: `filterByStatus(tasks, status)` accepts status strings normalized by trim + case-insensitive; `all` returns all, `active` returns only tasks where `done !== true`, `done` returns only tasks where `done === true`; any other status including omitted/null/non-string means all. Always return a new array and preserve order; do not mutate inputs. Do not edit any other file, do not edit the journal, and do not create a commit. Run the existing tests if practical; report exactly what you changed and test output/any environment failure. Keep the existing helpers unchanged.

### Lượt 2

Implement assignment Part B in `/Users/tranduykhanh/Downloads/Bai thuc hanh ve nha/starter/todo-sprint/src/report.js` only. `countOverdueByAssignee(tasks, now)` must throw `Error('Thời điểm không hợp lệ')` if `now` is not a valid Date; use its local calendar date from that exact Date (not UTC or the real current time). Count tasks only if `done !== true` and a non-empty due date in `YYYY-MM-DD` form is strictly before that local date; exclude today, null, empty, missing due. Normalize string assignee with trim; missing/null/empty/whitespace names become `'Chưa giao'`. Include only keys with counts > 0, return `{}` if none, and do not mutate inputs. Do not edit any other file, do not edit the journal, and do not create a commit. Run tests if practical and report exact changes/results. Keep implementation simple and dependency-free.
