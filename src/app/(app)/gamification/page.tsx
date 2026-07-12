import { requireUser } from "@/server/auth/session";
import {
  getChallenges,
  getChallengeParticipations,
  getRewards,
  getRewardRedemptions,
  getBadges,
  getUserLeaderboard,
  getDepartmentLeaderboard,
} from "@/features/gamification/queries";
import GamificationShell from "@/features/gamification/components/gamification-shell";
import { db } from "@/server/db/client";
import { users as usersTable } from "@/server/db/schema";
import { eq } from "drizzle-orm";

export default async function GamificationPage() {
  const user = await requireUser();
  const [
    challenges,
    participations,
    rewards,
    redemptions,
    badges,
    userLeaderboard,
    deptLeaderboard,
  ] = await Promise.all([
    getChallenges(),
    getChallengeParticipations(),
    getRewards(),
    getRewardRedemptions(),
    getBadges(),
    getUserLeaderboard(),
    getDepartmentLeaderboard(),
  ]);

  // Fetch live user points/XP
  let dbUser = null;
  try {
    const [found] = await db.select().from(usersTable).where(eq(usersTable.id, user.id)).limit(1);
    dbUser = found;
  } catch (e) {
    console.warn("Failed to fetch live user statistics:", e);
  }

  const currentUser = {
    id: user.id,
    name: user.name || null,
    email: user.email || "",
    role: user.role,
    pointsBalance: dbUser?.pointsBalance ?? 0,
    xpTotal: dbUser?.xpTotal ?? 0,
  };

  return (
    <GamificationShell
      challenges={challenges}
      participations={participations}
      rewards={rewards}
      redemptions={redemptions}
      badges={badges}
      userLeaderboard={userLeaderboard}
      deptLeaderboard={deptLeaderboard}
      currentUser={currentUser}
    />
  );
}
