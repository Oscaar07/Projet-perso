import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { AnalyticsService } from "./analytics.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import type { Request } from "express";

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
    constructor(
        private readonly analyticsService: AnalyticsService
    ) {}

    @Get('dashboard')
    getDashboard(@Req() req:Request) {
        return this.analyticsService.getDashBoard(req.user.id)
    }
}