import type { ProjectSummary } from "@/lib/project-management/types";
import { DatabaseService } from "@/lib/database/database.service";

export interface ProjectsRepository {
  list(): Promise<ProjectSummary[]>;
  getById(projectId: string): Promise<ProjectSummary | null>;
  create(input: unknown): Promise<ProjectSummary>;
  update(projectId: string, input: unknown): Promise<ProjectSummary>;
  remove(projectId: string): Promise<void>;
}

export class SupabaseProjectsRepository implements ProjectsRepository {
  constructor(private readonly db: DatabaseService) {}

  async list() {
    return this.db.notImplemented<ProjectSummary[]>("ProjectsRepository.list");
  }

  async getById(_projectId: string) {
    return this.db.notImplemented<ProjectSummary | null>("ProjectsRepository.getById");
  }

  async create(_input: unknown) {
    return this.db.notImplemented<ProjectSummary>("ProjectsRepository.create");
  }

  async update(_projectId: string, _input: unknown) {
    return this.db.notImplemented<ProjectSummary>("ProjectsRepository.update");
  }

  async remove(_projectId: string) {
    return this.db.notImplemented<void>("ProjectsRepository.remove");
  }
}
