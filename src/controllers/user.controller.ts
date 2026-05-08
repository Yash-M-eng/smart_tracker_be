import {
   Request,
   Response
}
from "express";

import {
   getUserProfileService
}
from "../services/user.service";

export const getUserProfileController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const response =
            await getUserProfileService(

               req.user!._id.toString()
            );

         return res.status(200).json({

            success: true,

            ...response
         });

      } catch (error: any) {

         return res.status(500).json({

            success: false,

            message:
               error.message
         });
      }
   };