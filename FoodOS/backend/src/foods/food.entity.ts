import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Food {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({length: 255})
    name: string;
    
    @Column({type: 'date', name:'expiration_date'})
    expirationDate: string;

    @Column({type: 'int', default: 1})
    quantity: number;

    @Column({length: 50, default: 'other'})
    category: string;

    @CreateDateColumn({name: 'created_at'})
    createdAt: Date;

    @UpdateDateColumn({name: 'updated_at'})
    updatedAt: Date;

    @Column({ type : 'uuid'})
    userId: string;
}