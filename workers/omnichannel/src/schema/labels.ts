export const BLOCK_KIND_LABEL = {
  paid: "Paid - trả phí",
  owned: "Owned - kênh sở hữu",
  earned: "Earned - lan tỏa",
  organic: "Organic - tự nhiên",
  data: "Data - dữ liệu, đo lường",
} as const;

/** Values are exactly the source link-type strings; the importer reverses this map. */
export const LINK_TYPE_LABEL = {
  audience: "Tệp khán giả chuyển tiếp",
  flow: "Luồng khách",
  "content-reuse": "Nội dung dùng lại",
  "data-insight": "Dữ liệu, insight",
  "social-proof": "Bằng chứng xã hội",
  loop: "Vòng lặp về pha trước",
} as const;
