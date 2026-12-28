import { Injectable, Logger } from '@nestjs/common';
import type {
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';

import { drizzle } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(DatabaseService.name);

  private readonly pool = new Pool({
    connectionTimeoutMillis: 5000,
  });

  readonly db = drizzle({ client: this.pool });

  async onModuleInit() {
    await this.db.execute(sql`SELECT 1`);
    this.logger.log('PostgreSQL connection verified');
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
