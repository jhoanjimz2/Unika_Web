import { User } from "./user.interface";

export interface LoginData {
  countryCode: string;
  phone: string;
  pin: string;
  rememberMe?: false;
  role?: "user";
}

export interface RecoverPinData {
  countryCode: string;
  phone: string;
  code?: string;
  newPin?: string
}

export interface LoginResponse extends User {
  user: User
}

export interface SmsSendCodeRequest {
  from: string;
  to: string;
  text: string;
  languageCode: string | null;
  hash?: string;
}

export interface SmsSendCodeResponse {
  entity: Entity;
  code: string;
}

interface Entity {
  id: string;
  clientId: string;
  status: string;
  statusCode?: any;
  from: string;
  country: string;
  to: string;
  normalizedTo: string;
  mccMnc?: any;
  charsCount: number;
  text: string;
  deliveredText: string;
  messagesCount: number;
  encoding: string;
  unicode: boolean;
  allowUnicode: boolean;
  charged: boolean;
  pricePerSms: number;
  priceUser: number;
  scheduledAt?: any;
  sentAt?: any;
  deliveredAt?: any;
  audienceContact?: any;
  metadata: Metadata;
}

interface Metadata {
  organizationName: string,
  organizationId: string,
  sendName: string,
  sendId: string
}

export interface CheckSmsCodeReqeust {
  code: string;
  idResponse: string;
}

export interface VerifyPhoneNumberRequest {
  prefix: string;
  phone: string;
}

export interface CheckSmsResponse {
  id: string,
  idResponse: string,
  code: string,
  isUsed: boolean,
  phoneNumber: string,
  languageCode: string,
  createdAt: string,
  updatedAt: string,
  dateExpired: string
}

// export interface RegisterData {
//   from?: string;
//   to: string;
//   text: string;
//   languageCode: string;
//   sendMessage: boolean;
//   hash: string;
// }