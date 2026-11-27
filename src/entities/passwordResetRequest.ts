import "reflect-metadata";
import { Entity, Column, CreateDateColumn, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.js";
import { v4 as uuid } from "uuid";

@Entity("password_reset_requests")
export class PasswordResetRequests {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column("varchar", { length: 36 })
  user_id!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column("varchar", { length: 20, default: "pending" })
  status!: string;

  @Column("varchar", { length: 36, nullable: true })
  reviewed_by!: string | null;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: "reviewed_by" })
  reviewer!: User | null;

  @CreateDateColumn()
  created_at!: Date;

  @Column("timestamp", { nullable: true })
  reviewed_at!: Date | null;

  constructor() {
    this.id = uuid();
  }
}