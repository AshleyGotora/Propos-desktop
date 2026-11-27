import "reflect-metadata"
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { Products } from "./products";
import { v4 as uuid } from "uuid";
import { User } from "./user";

@Entity("stock_movement")
export class StockMovement {
    @PrimaryColumn("varchar")
    readonly id: string;

    @Column("varchar", { length: 20 })
    stock_type!: string;

    @Column("varchar", { length: 36})
    product_id!: string;
    
    @JoinColumn({ name: "product_id" })
    @ManyToOne(() => Products)
    productId!: Products;

    @Column("int")
    quantity!: number;

    @Column("varchar", { length: 36 })
    user_id!: string;

    @JoinColumn({ name: "user_id" })
    @ManyToOne(() => User)
    userId!: User;

    @CreateDateColumn()
    created_at!: Date;


    constructor() {
        this.id = uuid();
    }
}