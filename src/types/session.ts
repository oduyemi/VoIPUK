export interface User {
    _id?: string;   
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    fullName: string;
    accessLevel: string;
    tenantCode: string;
    isSubscribed: boolean;
    profileCompleted: boolean;
    package: any | null;
    phone?: string;
    emailVerified?: boolean,
    provider?: string;
    dateJoined?: string;
    tenantAddress?: string;
    country?: string;
    state?: string;
    zipcode?: string;
    town?: string;
    tenantName?: string;
}

  export interface SessionData {
    valid: boolean;
    user: User | null;
  }
  