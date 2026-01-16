import Activity from "../models/ActivityLog";

export async function logActivity(
  {
    userId,
    boardId,
    entityId,
    entityType,
    action,
    metadata,
  },
  session = null
) {
  return Activity.create(
    [
      {
        userId,
        boardId,
        entityId,
        entityType,
        action,
        metadata,
      },
    ],
    session ? { session } : {}
  );
}
