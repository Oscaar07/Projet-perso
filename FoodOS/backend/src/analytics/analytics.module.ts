import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Food } from "../foods/food.entity";
import { AnalyticsController } from "./analytics.controller";
import { AnalyticsService } from "./analytics.service";


@Module({
    imports : [TypeOrmModule.forFeature([Food])],
    controllers : [AnalyticsController],
    providers : [AnalyticsService],
})
export class AnalyticsModule {}