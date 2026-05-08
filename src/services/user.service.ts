import User
from "../models/user.model";

import Task
from "../models/task.model";

import Habit
from "../models/habit.model";

export const getUserProfileService =
   async (
      userId: string
   ) => {

      const user =
         await User.findById(userId)
         .select(

            "name email isEmailVerified createdAt"
         );

      if (!user) {

         throw new Error(
            "User not found"
         );
      }

      // =========================
      // TASK COUNTS
      // =========================

      const completedTasks =
         await Task.countDocuments({

            user: userId,

            completed: true
         });

      const pendingTasks =
         await Task.countDocuments({

            user: userId,

            completed: false
         });

      const totalTasks =
         completedTasks +
         pendingTasks;

      // =========================
      // HABIT STATS
      // =========================

      const habits =
         await Habit.find({

            user: userId
         });

      const totalHabits =
         habits.length;

      const activeStreakHabits =
         habits.filter(

            (habit) =>
               habit.currentStreak > 0
         ).length;

      let longestStreak = 0;

      habits.forEach((habit) => {

         if (
            habit.bestStreak >
            longestStreak
         ) {

            longestStreak =
               habit.bestStreak;
         }
      });

      return {

         user: {

            name:
               user.name,

            email:
               user.email,

            isVerified:
               user.isEmailVerified,

            createdAt:
               user.createdAt,

            taskStats: {

               completed:
                  completedTasks,

               pending:
                  pendingTasks,

               total:
                  totalTasks
            },

            habitStats: {

               totalHabits,

               activeStreakHabits,

               longestStreak
            }
         }
      };
   };