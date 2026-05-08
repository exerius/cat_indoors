export interface User {
  id: number;
  username: string;
  email?: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface AuthResponse extends AuthTokens {
  user: User;
  message?: string;
}

export enum HairType {
  SHORT = 'S',
  LONG = 'L',
  HAIRLESS = 'H',
  CURLY = 'C'
}

export const HairTypeLabels: Record<HairType, string> = {
  [HairType.SHORT]: 'Short',
  [HairType.LONG]: 'Long',
  [HairType.HAIRLESS]: 'Hairless',
  [HairType.CURLY]: 'Curly'
};

export interface Cat {
  id?: number;
  owner: number;
  name: string;
  breed: string;
  hair_type: HairType;
  birth_date: string;
}