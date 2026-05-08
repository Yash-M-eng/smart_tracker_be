import express
from "express";

import {
   syncController
}
from "../controllers/sync.controller";

import {
   protect
}
from "../middlewares/auth.middleware";

const router =
   express.Router();

router.post(

   "/",

   protect,

   syncController
);

export default router;