import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { KyselyModule } from 'nestjs-kysely'
import { CamelCasePlugin, PostgresDialect } from 'kysely'
import { Pool } from "pg"
import * as dotenv from 'dotenv'

dotenv.config()

@Module({
  imports: [
    KyselyModule.forRoot({
      dialect: new PostgresDialect({
        pool: new Pool({
          connectionString: process.env.DATABASE_URL,
          ssl: false,
        }),
      }),
      plugins: [new CamelCasePlugin()],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
