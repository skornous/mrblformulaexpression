import type { InputDataType } from "../operators";
import type { Transaction } from "./mockApi";

export const resolve = (dataPath: string, obj: Transaction): unknown => {
  const dataPathSegments = dataPath.split(".");
  let data = obj;

  for (const pathSegment of dataPathSegments) {
    if (data && typeof data === "object" && pathSegment in data) {
      // @ts-expect-error -- dynanic access of object properties 
      data = data[pathSegment];
    } else {
      return data;
    }
  }
  return data;
}

export const resolveDataType = (data: string | undefined): InputDataType[] => {
  if (data === undefined) {
    return [];
  }


  if (!Number.isNaN(parseInt(data, 10))) {
    return [1];
  }

  if (data === "true" || data === "false") {
    return [true];
  }

  return ["string"]
}