const Router = require('express').Router;


const router = Router();

router.get("/hi", (req, res) => {
    res.json({
        success: true,
        message: "Tools route is working"
    })
});

module.exports = router;