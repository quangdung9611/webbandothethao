const db = require("../db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Tạo folder lưu ảnh nếu chưa có
const uploadFolder = path.join(__dirname, "../public/images/news");
if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder, { recursive: true });

// Cấu hình multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadFolder),
  filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage });
const uploadImage = upload.single("image");

// Lấy tất cả bài viết
const getAllNews = (req, res) => {
  const sql = "SELECT * FROM news ORDER BY news_id ASC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    res.json(results);
  });
};

// Lấy bài viết theo ID
const getNewsById = (req, res) => {
  const sql = "SELECT * FROM news WHERE news_id = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    if (!results.length) return res.status(404).json({ message: "Không tìm thấy tin tức" });
    res.json(results[0]);
  });
};

// Lấy 4 bài viết mới nhất
const getLatestPublishedNews = (req, res) => {
  const sql = `
    SELECT news_id, title, slug, image, content, published_at
    FROM news
    WHERE status = 'published'
    ORDER BY published_at DESC
    LIMIT 4
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    res.json(results);
  });
};

// Tạo bài viết mới
const createNews = (req, res) => {
  const { title, slug, content, status, published_at } = req.body;
  const image = req.file ? req.file.filename : null;

  const sql = `
    INSERT INTO news (title, slug, content, image, status, published_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  const values = [
    title,
    slug,
    content,
    image,
    status || "draft",
    published_at || null,
  ];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    res.status(201).json({ message: "Thêm tin tức thành công", news_id: result.insertId });
  });
};

// Cập nhật bài viết
const updateNews = (req, res) => {
  const { title, slug, content, status, published_at } = req.body;
  const image = req.file ? req.file.filename : req.body.image || null;

  const sql = `
    UPDATE news
    SET title=?, slug=?, content=?, image=?, status=?, published_at=?
    WHERE news_id=?
  `;
  const values = [
    title,
    slug,
    content,
    image,
    status || "draft",
    published_at || null,
    req.params.id,
  ];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    if (!result.affectedRows) return res.status(404).json({ message: "Không tìm thấy tin tức" });
    res.json({ message: "Cập nhật tin tức thành công" });
  });
};

// Xóa bài viết
const deleteNews = (req, res) => {
  const sql = "DELETE FROM news WHERE news_id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    if (!result.affectedRows) return res.status(404).json({ message: "Không tìm thấy tin tức" });
    res.json({ message: "Xóa tin tức thành công" });
  });
};

// Lấy bài viết theo slug
const getNewsBySlug = (req, res) => {
  const { slug } = req.params;
  const sql = `
    SELECT news_id, title, slug, image, content, published_at
    FROM news
    WHERE slug = ? AND status = 'published'
    LIMIT 1
  `;
  db.query(sql, [slug], (err, result) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });
    if (!result.length) return res.status(404).json({ message: "Không tìm thấy bài viết" });
    res.json(result[0]);
  });
};

module.exports = {
  uploadImage,
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getNewsBySlug,
  getLatestPublishedNews,
};
