const express = require("express");
const router = express.Router();
const newsController = require("../Controllers/NewsControllers");

// Lấy bài viết theo ID
router.get("/id/:id", newsController.getNewsById);

// Lấy 4 bài viết mới nhất
router.get("/latest", newsController.getLatestPublishedNews);

// Lấy bài viết theo slug
router.get("/:slug", newsController.getNewsBySlug);

// CRUD routes
router.get("/", newsController.getAllNews);
router.post("/", newsController.uploadImage, newsController.createNews);
router.put("/id/:id", newsController.uploadImage, newsController.updateNews);
router.delete("/id/:id", newsController.deleteNews);

module.exports = router;
