interface Completion {

   date: string;

   completed: boolean;
}

export const calculateHabitStreaks =
   (
      completions: Completion[]
   ) => {

      const completedDays =
         completions

            .filter(
               (item) =>
                  item.completed
            )

            .map(
               (item) =>
                  item.date
            )

            .sort(
               (
                  a,
                  b
               ) =>
                  new Date(a).getTime() -
                  new Date(b).getTime()
            );

      if (
         completedDays.length === 0
      ) {

         return {

            currentStreak: 0,

            bestStreak: 0
         };
      }

      let bestStreak = 1;

      let currentSequence = 1;

      for (
         let i = 1;
         i < completedDays.length;
         i++
      ) {

         const prev =
            new Date(
               completedDays[i - 1]
            );

         const curr =
            new Date(
               completedDays[i]
            );

         prev.setHours(
            0, 0, 0, 0
         );

         curr.setHours(
            0, 0, 0, 0
         );

         const diffDays =
            (
               curr.getTime() -
               prev.getTime()
            ) /
            (
               1000 *
               60 *
               60 *
               24
            );

         if (diffDays === 1) {

            currentSequence++;

            bestStreak =
               Math.max(

                  bestStreak,

                  currentSequence
               );

         } else {

            currentSequence = 1;
         }
      }

      let currentStreak = 0;

      let today =
         new Date();

      today.setHours(
         0, 0, 0, 0
      );

      for (
         let i =
            completedDays.length - 1;

         i >= 0;

         i--
      ) {

         const completedDate =
            new Date(
               completedDays[i]
            );

         completedDate.setHours(
            0, 0, 0, 0
         );

         const diffDays =
            (
               today.getTime() -
               completedDate.getTime()
            ) /
            (
               1000 *
               60 *
               60 *
               24
            );

         if (
            diffDays === currentStreak
         ) {

            currentStreak++;

         } else {

            break;
         }
      }

      return {

         currentStreak,

         bestStreak
      };
   };