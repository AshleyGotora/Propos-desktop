import "reflect-metadata";
import {
	Column,
	Entity,
	JoinColumn,
	PrimaryColumn,
	ManyToOne,
	CreateDateColumn,
} from "typeorm";
import { v4 as uuid } from "uuid";
import { Supplier } from "./supplier";

@Entity("products")
export class Products {
	@PrimaryColumn("varchar")
	readonly id: string;

	@Column("varchar")
	product!: string;

	@Column("varchar")
	category!: string;

	@Column({
		type: "decimal",
		precision: 10,
		scale: 2,
		transformer: {
			to: (value: number) => value,
			from: (value: string) => parseFloat(value),
		},
	})
	price!: number;

	@Column("int")
	quantity!: number;

	@Column("int")
	less_quantity!: number;

	@Column("varchar")
	supplier_id!: string;

	@JoinColumn({ name: "supplier_id" })
	@ManyToOne(() => Supplier)
	supplierId!: Supplier;

	@CreateDateColumn()
	created_at!: Date;

	constructor() {
		this.id = uuid();
	}
}
