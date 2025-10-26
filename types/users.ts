// user type as per the project need

export type UserType = {
  name: string;
  age: number;
  address: Record<string, unknown>;
  additional_info?: Record<string, unknown>;
};