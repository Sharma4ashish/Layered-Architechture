const {Router} = require('express');
const toolboxRouter = require("./toolbox.route"); 

const router = Router();

router.use("/tools", toolboxRouter)

module.exports = router;