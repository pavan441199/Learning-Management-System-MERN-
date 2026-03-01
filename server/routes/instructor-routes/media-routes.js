const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadMediaToClodinary, deleteMediaFromClodinary } = require("../../helpers/cloudinary");


const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"),
    async (req, res) => {
        try {
            const result = await uploadMediaToClodinary(req.file.path);
            res.status(201).json({
                success: true,
                message: "Media uploaded successfully",
                data: result,
            })
        } catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: "Failed to upload media",
                error: error.message,
            })
        }
    }
);

router.delete("/delete/:id",
    async (req, res) => {
        try {
            const { id } = req.params;
            if (!id) {
                return res.status(400).json({
                    success: false,
                    message: "Media ID is required",
                })
            }
            const result = await deleteMediaFromClodinary(id);
            res.status(200).json({
                success: true,
                message: "Media deleted successfully",
                data: result,
            })
        } catch (error) {
            console.log(error);
            res.status(500).json({
                success: false,
                message: "Failed to delete media",
                error: error.message,
            })
        }
    }
);
router.post("/bulk-upload", upload.array("files", 10), async (req, res) => {
  try {
    const uploadPromises = req.files.map((fileItem) =>
      uploadMediaToClodinary(fileItem.path)
    );

    const results = await Promise.all(uploadPromises);

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (event) {
    console.log(event);

    res
      .status(500)
      .json({ success: false, message: "Error in bulk uploading files" });
  }
});
module.exports = router;