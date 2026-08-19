import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Food } from './food.entity';

@Injectable()
export class FoodsService {
    constructor(
        @InjectRepository(Food)
        private readonly foodRepository: Repository<Food>, 
    ){}

    async findAll(userId:string): Promise<Food[]> {
        return this.foodRepository.find({ where: {userId}, order: {expirationDate: 'ASC'}});
    }

    async findOne(id:string, userId:string): Promise<Food | null> {
        return this.foodRepository.findOneBy({ id, userId });
    }

    async create(data: Partial<Food>, userId: string): Promise<Food> {
        const food = this.foodRepository.create({...data, userId});
        return this.foodRepository.save(food)
    }

    async update(id:string, data: Partial<Food>, userId: string): Promise<Food | null> {
        await this.foodRepository.update({id, userId}, data)
        return this.findOne(id, userId)
    }

    async remove(id:string, userId:string): Promise<void> {
        await this.foodRepository.delete({id, userId})
    }

    async findExpiring(userId: string): Promise<Food[]> {
        const today = new Date()
        const limit = new Date()
        limit.setDate(limit.getDate() + 7)
        
        return this.foodRepository.find({
            where: {
                userId,
                expirationDate : Between(today.toISOString().slice(0,10), limit.toISOString().slice(0,10)),
            },
            order : {expirationDate: 'ASC'}
        })
    }
}
