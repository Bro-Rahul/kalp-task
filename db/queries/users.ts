import { UserType } from "@/types/users";
import { users } from "../schema";
import { db } from "..";
import { sql } from "drizzle-orm";

export const createUsers = async (usersData: UserType[]) => {
  const chunkSize = 10000;

  // creating the user in batch as it data may be too larges and using the transection for to do the rollback if fail occer
  await db.transaction(async (tx) => {
    for (let i = 0; i < usersData.length; i += chunkSize) {
      const chunk = usersData.slice(i, i + chunkSize);
      await tx.insert(users).values(chunk);
    }
  });
};


export const getAllUsers = async () => {
  const usersList = await db.select().from(users);
  return usersList;
}

export async function printAgeDistribution() {

  const totalResult = await db.select({
    count: sql<number>`COUNT(*)`
  }).from(users);
  const totalUsers = totalResult[0].count;

  // Age groups aggregation (repeat CASE in GROUP BY)
  // and creating the custume column named age_grp for distribution
  const ageGroups = await db.select({
    age_group: sql<string>`
      CASE
        WHEN age < 20 THEN '< 20'
        WHEN age BETWEEN 20 AND 40 THEN '20 to 40'
        WHEN age BETWEEN 41 AND 60 THEN '40 to 60'
        ELSE '> 60'
      END
    `,
    count: sql<number>`COUNT(*)`
  })
  .from(users)
  .groupBy(sql`
      CASE
        WHEN age < 20 THEN '< 20'
        WHEN age BETWEEN 20 AND 40 THEN '20 to 40'
        WHEN age BETWEEN 41 AND 60 THEN '40 to 60'
        ELSE '> 60'
      END
  `);

  let result = '';

  ageGroups.forEach(row => {
    const percent = ((row.count / totalUsers) * 100).toFixed(0);
    result += `${row.age_group} -> ${percent}\n`;
  });
  return result;
}
