# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ                                                | Tệp agent đổi    | Kết quả npm test                                               | Quyết định | Lý do và bằng chứng                                                                                                                                                                                                                                                                            |
| ---- | ---- | --------------------- | ----------------------------------------------------- | ---------------- | -------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | A    | `c0b3e16`             | General-purpose coding agent (không phải Claude Code) | `src/filters.js` | tests 7, pass 0, fail 7 (`ERR_TAP_LEXER_ERROR`, Node v18.14.0) | Giữ        | Diff chỉ đổi thân `filterByStatus`; `node test/status.test.js` cho tests 3, pass 3, fail 0; kiểm tra thêm `Done`, `ACTIVE`, status không truyền/null/số, giá trị done không chuẩn và mảng kết quả mới đều qua. `npm test` lỗi parser tiếng Việt ở cả baseline, không phải lỗi assertion của A. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Implement assignment Part A in `/Users/tranduykhanh/Downloads/Bai thuc hanh ve nha/starter/todo-sprint/src/filters.js` only. Requirements: `filterByStatus(tasks, status)` accepts status strings normalized by trim + case-insensitive; `all` returns all, `active` returns only tasks where `done !== true`, `done` returns only tasks where `done === true`; any other status including omitted/null/non-string means all. Always return a new array and preserve order; do not mutate inputs. Do not edit any other file, do not edit the journal, and do not create a commit. Run the existing tests if practical; report exactly what you changed and test output/any environment failure. Keep the existing helpers unchanged.
