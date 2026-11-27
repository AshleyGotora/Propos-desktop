import "reflect-metadata"
import { PrimaryColumn, Column, Entity } from "typeorm";
import { v4 as uuid } from "uuid";

@Entity("payment_method")
export class PaymentMethod {
    @PrimaryColumn("varchar")
    readonly id: string

    @Column("varchar")
    payment_name!: string

    constructor() {
        this.id = uuid();
    }
}   