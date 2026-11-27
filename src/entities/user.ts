import "reflect-metadata"
import { Entity, PrimaryColumn, Column, JoinColumn, ManyToOne, CreateDateColumn } from "typeorm"
import { Profile } from "./profile"
import { v4 as uuid } from "uuid"

@Entity("users")
export class User {

    @PrimaryColumn("varchar")
    readonly id: string

    @Column("varchar")
    fullname!: string

    @Column("varchar")
    username!: string

    @Column("varchar")
    password!: string

    @Column("varchar")
    contact!: string

    @Column("varchar")
    profile_id!: string

    @Column( { type:"boolean", default: true })
    must_change_password!: boolean

    @JoinColumn({ name: "profile_id" })
    @ManyToOne(() => Profile)
    profileId!: Profile

    @CreateDateColumn()
    created_at!: Date

    constructor() {
        this.id = uuid();
    }

}
