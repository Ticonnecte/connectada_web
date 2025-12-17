import { v4 as uuidv4 } from "uuid";

export function generateSessionToken() {
  const guid = uuidv4();
  const timestamp = Date.now();
  const sessionToken = `${guid}-${timestamp}`;
  return sessionToken;
}
