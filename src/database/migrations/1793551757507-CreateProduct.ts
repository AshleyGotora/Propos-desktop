import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateProduct1793551757507 implements MigrationInterface {
	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.createTable(
			new Table({
				name: "products",
				columns: [
					{
						name: "id",
						type: "varchar",
						length: "36",
						isPrimary: true,
					},
					{
						name: "product",
						type: "varchar",
					},
					{
						name: "category",
						type: "varchar",
					},
					{
						name: "price",
						type: "decimal",
						precision: 10,
						scale: 2,
					},
					{
						name: "quantity",
						type: "int",
					},
					{
						name: "less_quantity",
						type: "int",
					},
					{
						name: "supplier_id",
						type: "varchar",
						length: "36",
					},
					{
						name: "created_at",
						type: "timestamp",
						default: "now()",
					},
				],
				foreignKeys: [
					{
						name: "FKSupplierIdProducts",
						columnNames: ["supplier_id"],
						referencedTableName: "supplier",
						referencedColumnNames: ["id"],
						onDelete: "RESTRICT",
					},
				],
			}),
		);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		queryRunner.dropTable("products");
	}
}
