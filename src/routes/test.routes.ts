import { Router }
   from "express";

import { protect }
   from "../middlewares/auth.middleware";

const router = Router();

router.get(
   "/me",
   protect,
   (req, res) => {

      return res.status(200).json({

         success: true,

         user: req.user
      });
   }
);

export default router;