/** Stopword lists copied from the Python cleaner (cleaner.py:33-56). Duplicates in the originals are harmless in a Set. */

export const VI_STOPWORDS = new Set([
  "la", "co", "khong", "da", "se", "dang", "cua", "va", "voi", "hay", "nhung", "mot", "hai", "ba", "cac", "nhung", "moi", "nay", "do", "kia", "thi", "ma", "neu", "thi", "de", "cho", "cung", "den", "tu", "trong", "ngoai", "tren", "duoi", "ben", "boi", "vi", "cu", "con", "chi", "chang", "roi", "rang", "thay", "lam", "lai", "nua", "ve", "nao", "nhu", "vay", "là", "có", "không", "đã", "sẽ", "đang", "của", "và", "với", "hay", "nhưng", "một", "hai", "ba", "các", "những", "mỗi", "này", "đó", "kia", "thì", "mà", "nếu", "để", "cho", "cũng", "đến", "từ", "trong", "ngoài", "trên", "dưới", "bên", "bởi", "vì", "cứ", "còn", "chỉ", "rồi", "rằng", "thấy", "làm", "lại", "nữa", "về", "nào", "như", "vậy",
]);

export const EN_STOPWORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did", "will", "would", "could", "should", "may", "might", "must", "can", "of", "in", "on", "at", "to", "for", "with", "by", "from", "as", "and", "or", "but", "if", "then", "so", "than", "that", "this", "these", "those", "it", "its",
]);

export const STOPWORDS = new Set([...VI_STOPWORDS, ...EN_STOPWORDS]);
