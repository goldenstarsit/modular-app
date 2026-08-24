export type DatabaseValue =
  | string
  | number
  | boolean
  | null
  | Uint8Array;

export type DatabaseParams = DatabaseValue[];

export interface ExecuteResult {
  changes: number;
  lastInsertId: number;
}
