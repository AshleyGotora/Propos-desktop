import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateSupplier1793551726571 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        queryRunner.createTable(
            new Table({
                name: "supplier",
                columns: [
                    {
                        name: "id",
                        type: "varchar",
                        length: "36",
                        isPrimary: true
                    },
                    {
                        name: "supplier_name",
                        type: "varchar"
                        
                    },
                    {
                        name: "residence_id",
                        type: "varchar",
                        length: "36"
                    },
                    {
                        name: "contact",
                        type: "varchar",
                        length: "9"
                    },
                    {
                        name: "email",
                        type: "varchar"
                    }
                ],
                foreignKeys: [
                    {
                        name: "FKResidenceIdSupplier",
                        referencedTableName: "residence",
                        referencedColumnNames: ["id"],
                        columnNames: ["residence_id"],
                        onDelete: "RESTRICT"
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        queryRunner.dropTable("supplier");
    }

}