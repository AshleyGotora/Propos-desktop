import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreatePasswordResetRequests1793597989879 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: "password_reset_requests",
                columns: [
                    {
                        name: "id",
                        type: "varchar",
                        length: "36",
                        isPrimary: true
                    },
                    {
                        name: "user_id",
                        type: "varchar",
                        length: "36",
                    },
                    {
                        name: "status",
                        type: "varchar",
                        length: "20",
                        default: "'pending'"
                    },
                    {
                        name: "reviewed_by",
                        type: "varchar",
                        length: "36",
                        isNullable: true
                    },
                    {
                        name: "created_at",
                        type: "timestamp",
                        default: "now()"
                    },
                    {
                        name: "reviewed_at",
                        type: "timestamp",
                        isNullable: true
                    },
                ],
                foreignKeys: [
                    {
                        name: "FKUserIdPasswordResetRequest",
                        referencedTableName: "users",
                        referencedColumnNames: ["id"],
                        columnNames: ["user_id"],
                        onDelete: "RESTRICT"
                    },
                    {
                        name: "FKReViewedByPasswordResetRequest",
                        referencedTableName: "users",
                        referencedColumnNames: ["id"],
                        columnNames: ["reviewed_by"],
                        onDelete: "RESTRICT"
                    }
                ]
            })

        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("password_reset_requests");
    }

}
