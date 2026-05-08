import { transporter }
   from "../config/mail";

import { env }
   from "../config/env";

export const sendVerificationEmail =
   async (
      email: string,
      token: string
   ) => {

      try {

         const verificationUrl =
            `${env.API_BASE_URL}/api/auth/verify-email/${token}`;

         console.log(
            "Sending verification email to:",
            email
         );

         const info =
            await transporter.sendMail({

               from: env.MAIL_FROM,

               to: email,

               subject: "Verify Your Email",

               html: `
                  <h2>Smart Tracker</h2>

                  <p>
                     Please click below to verify your email.
                  </p>

                  <a href="${verificationUrl}">
                     Verify Email
                  </a>
               `
            });

         console.log(
            "MAIL SENT:",
            info.messageId
         );

      } catch (error) {

         console.log(
            "EMAIL ERROR:",
            error
         );

         throw error;
      }
   };