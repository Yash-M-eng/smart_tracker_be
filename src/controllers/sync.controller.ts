import {
   Request,
   Response
}
from "express";

import {
   syncService
}
from "../services/sync.service";

export const syncController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const actions =
            req.body.actions;

         if (
            !Array.isArray(actions)
         ) {

            return res.status(400).json({

               success: false,

               message:
                  "Actions array is required"
            });
         }

         const results =
            await syncService(

               req.user!._id.toString(),

               actions
            );

         return res.status(200).json({

            success: true,

            results
         });

      } catch (error: any) {

         return res.status(500).json({

            success: false,

            message:
               error.message
         });
      }
   };