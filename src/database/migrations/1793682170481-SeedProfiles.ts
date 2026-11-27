import { type MigrationInterface, type QueryRunner } from "typeorm";

export class SeedProfiles1793800000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO profile (id, name) VALUES
        (UUID(), 'admin'),
        (UUID(), 'super-operator'),
        (UUID(), 'operator'),
        (UUID(), 'auditor')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM profile WHERE name IN ('super-operator', 'operator', 'auditor')
    `);
  }
}