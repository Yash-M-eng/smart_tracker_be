import express
from "express";

import {
   protect
}
from "../middlewares/auth.middleware";

import {
   getUserProfileController
}
from "../controllers/user.controller";

const router =
   express.Router();

router.get(

   "/profile",

   protect,

   getUserProfileController
);

export default router;