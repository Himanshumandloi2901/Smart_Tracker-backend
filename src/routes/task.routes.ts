import { Router }
   from "express";

import { protect }
   from "../middlewares/auth.middleware";

import {

   createTaskController,

   getTasksController,

   updateTaskController,

   deleteTaskController

} from "../controllers/task.controller";

const router = Router();

router.use(protect);

router.post(
   "/",
   createTaskController
);

router.get(
   "/",
   getTasksController
);

router.patch(
   "/:id",
   updateTaskController
);

router.delete(
   "/:id",
   deleteTaskController
);

export default router;