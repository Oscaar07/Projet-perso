import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards, Req } from '@nestjs/common';
import { FoodsService } from './foods.service';
import { Food } from './food.entity';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { Request } from 'express';

@Controller('foods')
@UseGuards(JwtAuthGuard)
export class FoodsController {
    constructor(private readonly foodsService: FoodsService) {}

    @Get()
    findAll(@Req() req: Request) {
        return this.foodsService.findAll(req.user.id)
    }

     @Get('expiring')
    async expiring(@Req() req:Request) : Promise<Food[]>{
        return this.foodsService.findExpiring(req.user.id)
    }

    @Get(':id')
    async findOne(@Param('id') id: string, @Req() req: Request): Promise<Food | null> {
        return this.foodsService.findOne(id, req.user.id)
    }

    @Post()
    async create(@Body() data: CreateFoodDto, @Req() req: Request): Promise<Food> {
        return this.foodsService.create(data, req.user.id);
    }

    @Patch(':id')
    async update(@Param('id') id: string, @Body() data: UpdateFoodDto, @Req() req: Request): Promise<Food | null> {
        return this.foodsService.update(id, data, req.user.id);
    }

    @Delete(':id')
    async remove(@Param('id') id: string, @Req() req: Request): Promise<void> {
        return this.foodsService.remove(id, req.user.id);
    }
}