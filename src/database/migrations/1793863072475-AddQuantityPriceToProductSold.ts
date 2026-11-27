import { type MigrationInterface, type QueryRunner, TableColumn } from "typeorm";

export class AddQuantityPriceToProductSold1793900000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns("product_sold", [
      new TableColumn({ name: "quantity", type: "int", default: 1 }),
      new TableColumn({ name: "price", type: "decimal", precision: 10, scale: 2, default: 0 }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumns("product_sold", ["quantity", "price"]);
  }
}