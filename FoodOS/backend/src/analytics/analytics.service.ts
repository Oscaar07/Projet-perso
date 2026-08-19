import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Food } from "../foods/food.entity";
import { Between, LessThanOrEqual, Repository } from "typeorm";

@Injectable()
export class AnalyticsService {
    constructor(
        @InjectRepository(Food)
        private readonly foodRepository: Repository<Food>
    ) {}

    async getDashBoard(userId : string) {
        const total = await this.foodRepository.count({where: { userId }});
        const today = new Date().toISOString().slice(0,10);
        const expired = await this.foodRepository.count({where: {userId, expirationDate: LessThanOrEqual(today)}, });
        const in3Days = new Date();
        in3Days.setDate(in3Days.getDate() + 3);
        const urgent = await this.foodRepository.count({where: {userId, expirationDate: Between(today, in3Days.toISOString().slice(0,10))}});
        return {total, expired, urgent}
    }
}