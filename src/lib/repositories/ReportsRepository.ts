import { DatabaseService } from "@/lib/database/database.service";

export interface ReportsRepository {
  list(): Promise<unknown[]>;
  getById(reportId: string): Promise<unknown | null>;
  create(input: unknown): Promise<unknown>;
  update(reportId: string, input: unknown): Promise<unknown>;
  remove(reportId: string): Promise<void>;
}

export class SupabaseReportsRepository implements ReportsRepository {
  constructor(private readonly db: DatabaseService) {}

  async list() {
    return this.db.notImplemented<unknown[]>("ReportsRepository.list");
  }

  async getById(_reportId: string) {
    return this.db.notImplemented<unknown | null>("ReportsRepository.getById");
  }

  async create(_input: unknown) {
    return this.db.notImplemented<unknown>("ReportsRepository.create");
  }

  async update(_reportId: string, _input: unknown) {
    return this.db.notImplemented<unknown>("ReportsRepository.update");
  }

  async remove(_reportId: string) {
    return this.db.notImplemented<void>("ReportsRepository.remove");
  }
}
