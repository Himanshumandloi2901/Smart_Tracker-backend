import { Router }
   from "express";

import { protect }
   from "../middlewares/auth.middleware";

import {

   createHabitController,

   getHabitsController,

   updateHabitController,

   deleteHabitController,

   toggleHabitCompletionController

} from "../controllers/habit.controller";

const router = Router();

router.use(protect);

router.post(
   "/",
   createHabitController
);

router.get(
   "/",
   getHabitsController
);

router.patch(
   "/:id",
   updateHabitController
);

router.delete(
   "/:id",
   deleteHabitController
);

router.patch(
   "/:id/toggle",
   toggleHabitCompletionController
);

export default router;