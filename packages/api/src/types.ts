import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import type { route } from "./index.ts";
import type { users } from "./db/schema.ts";

type WithCreatedAtProperty<T> = Omit<T, "createdAt"> & { createdAt: string | null }

export type ApiType = typeof route
export type UserSelectType = WithCreatedAtProperty<InferSelectModel<typeof users>>
export type UserInsertType = Omit<InferInsertModel<typeof users>, 'createdAt'>