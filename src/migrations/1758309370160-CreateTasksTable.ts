import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTasksTable1758309370160 implements MigrationInterface {
  name = 'CreateTasksTable1758309370160'

  public async up(queryRunner: QueryRunner): Promise<void> {
    // ✅ Remova a criação da tabela users se ela já existe
    // await queryRunner.query(`CREATE TABLE ...`);

    // ✅ Remova ou corrija o drop errado
    // await queryRunner.query(`ALTER TABLE \`tasks\` DROP COLUMN \`created_at\``);

    // continue apenas com as alterações que realmente faltam
    await queryRunner.query(`ALTER TABLE \`tasks\` ADD \`title\` varchar(255) NOT NULL`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // ajuste de forma simétrica ao up
  }
}
