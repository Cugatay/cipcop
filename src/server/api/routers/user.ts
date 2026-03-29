import { z } from "zod";
import { compare as bcryptCompare } from "bcrypt";
import { sign as jwtSign } from "jsonwebtoken";
import {
  createTRPCRouter,
  publicProcedure,
  privateProcedure,
} from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { env } from "@/env";

export const userRouter = createTRPCRouter({
  login: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.db.user.findUnique({
        where: { email: input.email },
      });

      if (!user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
        });
      }

      const isValidPassword = await bcryptCompare(
        input.password,
        user.password,
      );

      if (!isValidPassword) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Invalid email or password",
        });
      }

      const token = jwtSign({ id: user.id }, env.AUTH_SECRET);

      return { token };
    }),
  getDashboard: privateProcedure.query(async ({ ctx: { db, session } }) => {
    const userId = session.id;

    const [userSatellites, satelliteCount, allCollisionGroups] =
      await Promise.all([
        db.satellite.findMany({
          where: {
            user: { some: { id: userId } },
          },
          include: {
            CollisionGroups: {
              include: {
                cdms: true,
              },
            },
          },
        }),
        db.satellite.count(),
        db.collisionGroup.findMany({
          where: {
            satellites: {
              some: {
                user: { some: { id: userId } },
              },
            },
          },
          include: {
            cdms: true,
          },
        }),
      ]);

    return {
      satellites: userSatellites,
      collisionGroups: allCollisionGroups,
      totalSatelliteCount: satelliteCount,
    };
  }),
});
