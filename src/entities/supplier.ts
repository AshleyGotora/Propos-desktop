import {} from "reflect-metadata"
import { PrimaryColumn, Column, JoinColumn, ManyToOne, Entity } from "typeorm"
import { v4 as uuid } from "uuid"
import { Residence } from "./residence"

@Entity("supplier")
export class Supplier {
    @PrimaryColumn("varchar")
    readonly id: string

    @Column("varchar")
    supplier_name!: string

    @Column("varchar")
    residence_id!: string

    @JoinColumn({ name: "residence_id" })
    @ManyToOne(() => Residence)
    residenceId!: Residence

    @Column({ type: "varchar", length: 9 })
    contact!: string

    @Column("varchar", {nullable: true})
    email!: string

    constructor() {
        this.id = uuid();
    }
}