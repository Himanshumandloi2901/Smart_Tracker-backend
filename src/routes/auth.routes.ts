import express
from "express";

import {

   signupController,

   verifyEmailController,

   loginController,

   logoutController,

   deleteAccountController

} from "../controllers/auth.controller";

import {
   protect
} from "../middlewares/auth.middleware";

const router =
   express.Router();

router.post(
   "/signup",
   signupController
);

router.get(
   "/verify-email/:token",
   verifyEmailController
);

router.post(
   "/login",
   loginController
);

router.post(
   "/logout",

   protect,

   logoutController
);

router.delete(
   "/delete-account",

   protect,

   deleteAccountController
);

export default router;