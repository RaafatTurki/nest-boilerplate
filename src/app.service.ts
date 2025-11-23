import { Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DB } from 'kysely-codegen';
import { InjectKysely } from 'nestjs-kysely';

@Injectable()
export class AppService {

  constructor(@InjectKysely() private readonly k: Kysely<DB>) {}

  async getHello() {

    // await this.k.insertInto("role").values({ name: "test", perms: [] }).execute()

    // await this.k.selectFrom("role").selectAll().execute()
    // await this.k.selectFrom("role").selectAll().executeTakeFirstOrThrow()

    // await this.k.updateTable("role").set({ perms: ["A"] }).where("name", "=", "ASD").execute()

    // await this.k.deleteFrom("role").where("name", "=", "ASD").execute()

    return "query executed successfully";
  }
}
