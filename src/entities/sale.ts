import "reflect-metadata"
import { Column, JoinColumn, ManyToOne, PrimaryColumn, CreateDateColumn, Entity } from "typeorm";
import { User } from "./user";
import { PaymentMethod } from "./paymentMethod";
import { v4 as uuid } from "uuid";

@Entity("sale")
export class Sale {
    @PrimaryColumn("varchar")
    readonly id: string

    @Column("string")
    id_users!: string

    @JoinColumn({ name: "id_users" })
    @ManyToOne(() => User)
    idUsers!: User

    @Column({ 
        type: "decimal", 
        precision: 10, 
        scale: 2, transformer: {
            to: (v: number) => v,
            from: (v: string) => parseFloat(v)
        } 
    })
    total!: number

    @CreateDateColumn()
    sale_date!: Date

    @Column("varchar")
    payment_method_id!: string

    @JoinColumn({ name: "payment_method_id"})
    @ManyToOne(() => PaymentMethod)
    paymentMethodId!: PaymentMethod

    constructor() {
        this.id = uuid();
    }
}