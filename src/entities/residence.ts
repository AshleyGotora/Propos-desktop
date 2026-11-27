import "reflect-metadata"
import { Column, Entity, PrimaryColumn } from "typeorm";
import { v4 as uuid } from "uuid";

@Entity("residence")
export class Residence {
    @PrimaryColumn("varchar")
    readonly id: string

    @Column("varchar")
    residence_name!: string

    constructor() {
        this.id = uuid();
    }
}