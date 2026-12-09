import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth";
import { sendSuccess } from "../utils/response";

export const dashboardRouter = Router();
dashboardRouter.use(requireAuth);

dashboardRouter.get("/admin", requireRole("PLATFORM_ADMIN"), (_req, res) =>
  sendSuccess(res, { organizations: 12, users: 340, openIncidents: 1 }));

dashboardRouter.get("/owner", requireRole("ORG_OWNER"), (_req, res) =>
  sendSuccess(res, { teams: 4, activeProjects: 9, members: 27 }));

dashboardRouter.get("/manager", requireRole("PROJECT_MANAGER"), (_req, res) =>
  sendSuccess(res, { projects: 3, overdueTasks: 5, milestonesThisWeek: 2 }));

dashboardRouter.get("/member", requireRole("TEAM_MEMBER"), (_req, res) =>
  sendSuccess(res, { assignedTasks: 8, dueToday: 2, completedThisWeek: 11 }));