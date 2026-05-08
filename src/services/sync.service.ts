import Task
from "../models/task.model";

import Habit
from "../models/habit.model";

import {
   calculateHabitStreaks
}
from "../utils/calculateHabitStreak";

export const syncService =
   async (
      userId: string,
      actions: any[]
   ) => {

      const results = [];

      for (const item of actions) {

         try {

            const {

               entity,

               action,

               localId,

               serverId,

               data

            } = item;

            // =====================================
            // TASKS
            // =====================================

            if (entity === "task") {

               // CREATE TASK

               if (action === "create") {

                  const task =
                     await Task.create({

                        user: userId,

                        title:
                           data.title,

                        description:
                           data.description,

                        dueDate:
                           data.dueDate,

                        completed:
                           data.completed || false
                     });

                  results.push({

                     entity: "task",

                     action: "create",

                     localId,

                     serverId:
                        task._id,

                     status: "success"
                  });
               }

               // UPDATE TASK

               if (action === "update") {

                  await Task.findOneAndUpdate(

                     {
                        _id: serverId,

                        user: userId
                     },

                     data,

                     {
                        new: true
                     }
                  );

                  results.push({

                     entity: "task",

                     action: "update",

                     serverId,

                     status: "success"
                  });
               }

               // DELETE TASK

               if (action === "delete") {

                  await Task.findOneAndDelete({

                     _id: serverId,

                     user: userId
                  });

                  results.push({

                     entity: "task",

                     action: "delete",

                     serverId,

                     status: "success"
                  });
               }
            }

            // =====================================
            // HABITS
            // =====================================

            if (entity === "habit") {

               // CREATE HABIT

               if (action === "create") {

                  const habit =
                     await Habit.create({

                        user: userId,

                        title:
                           data.title,

                        description:
                           data.description,

                        frequency:
                           data.frequency,

                        currentStreak: 0,

                        bestStreak: 0
                     });

                  results.push({

                     entity: "habit",

                     action: "create",

                     localId,

                     serverId:
                        habit._id,

                     status: "success"
                  });
               }

               // UPDATE HABIT

               if (action === "update") {

                  await Habit.findOneAndUpdate(

                     {
                        _id: serverId,

                        user: userId
                     },

                     data,

                     {
                        new: true
                     }
                  );

                  results.push({

                     entity: "habit",

                     action: "update",

                     serverId,

                     status: "success"
                  });
               }

               // DELETE HABIT

               if (action === "delete") {

                  await Habit.findOneAndDelete({

                     _id: serverId,

                     user: userId
                  });

                  results.push({

                     entity: "habit",

                     action: "delete",

                     serverId,

                     status: "success"
                  });
               }

               // TOGGLE HABIT

               if (action === "toggle") {

                  const habit =
                     await Habit.findOne({

                        _id: serverId,

                        user: userId
                     });

                  if (!habit) {
                     continue;
                  }

                  const today =
                     new Date()
                        .toISOString()
                        .split("T")[0];

                  const existingCompletion =
                     habit.completions.find(

                        (item: any) =>
                           item.date === today
                     );

                  if (existingCompletion) {

                     existingCompletion.completed =
                        data.completed;

                  } else {

                     habit.completions.push({

                        date: today,

                        completed:
                           data.completed
                     });
                  }

                  const {

                     currentStreak,

                     bestStreak

                  } =
                     calculateHabitStreaks(
                        habit.completions
                     );

                  habit.currentStreak =
                     currentStreak;

                  habit.bestStreak =
                     bestStreak;

                  await habit.save();

                  results.push({

                     entity: "habit",

                     action: "toggle",

                     serverId,

                     status: "success"
                  });
               }
            }

         } catch (error: any) {

            results.push({

               entity:
                  item.entity,

               action:
                  item.action,

               localId:
                  item.localId,

               serverId:
                  item.serverId,

               status: "failed",

               error:
                  error.message
            });
         }
      }

      return results;
   };