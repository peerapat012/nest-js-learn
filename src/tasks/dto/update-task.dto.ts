export class UpdateTaskDto {
  readonly title?: string;
  readonly description?: string;
  readonly status?: string;
  readonly priority?: string;
  readonly isCompleted?: boolean;
  readonly isDeleted?: boolean;
}
