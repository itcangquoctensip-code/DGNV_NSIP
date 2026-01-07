// config.js
const FORM_CONFIG = [
  {
    type: "text",
    label: "Họ và tên",
    name: "full_name"
  },
  {
    type: "date",
    label: "Ngày vào làm",
    name: "start_date"
  },
  {
    type: "number",
    label: "Điểm tự đánh giá",
    name: "self_score",
    min: 0,
    max: 100
  },
  {
    type: "textarea",
    label: "Nhận xét",
    name: "comment"
  }
];
