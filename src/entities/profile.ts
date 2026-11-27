import "reflect-metadata"
import { Entity, PrimaryColumn, Column } from "typeorm";
import { v4 as uuid } from "uuid";

@Entity("profile")
export class Profile {
    @PrimaryColumn("varchar")
    readonly id: string

    @Column("varchar")
    name!: string

    constructor() {
        this.id = uuid()
    }
}