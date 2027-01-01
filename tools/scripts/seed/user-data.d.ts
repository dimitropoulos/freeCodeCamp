// Without this, TypeScript infers the type of every entry in the 76,000 lines
// of user-data.js, and then compares them with each other.
import type { ObjectId } from 'mongodb';

type UserData = Record<string, unknown>;

export const blankUser: UserData;
export const publicUser: UserData;
export const demoUser: UserData;
export const fullyCertifiedUser: UserData;
export const almostFullyCertifiedUser: UserData;
export const unclaimedUser: UserData;
export const userIds: ObjectId[];
