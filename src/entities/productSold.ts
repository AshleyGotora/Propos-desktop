import "reflect-metadata";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { v4 as uuid } from "uuid";
import { Products } from "./products.js";
import { Sale } from "./sale.js";

@Entity("product_sold")
export class ProductSold {
  @PrimaryColumn("varchar", { length: 36 })
  readonly id: string;

  @Column("varchar", { length: 36 })
  product_id!: string;

  @ManyToOne(() => Products)
  @JoinColumn({ name: "product_id" })
  product!: Products;

  @Column("varchar", { length: 36 })
  sale_id!: string;

  @ManyToOne(() => Sale)
  @JoinColumn({ name: "sale_id" })
  sale!: Sale;

  @Column({ type: "int" })
  quantity!: number;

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

  constructor() {
    this.id = uuid();
  }
}