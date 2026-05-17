import { Contract } from "./contract.interface";

export interface User {
  id: string;
  prog: number;
  email: string;
  phoneNumber: string;
  userID: string;
  pin: string;
  status: boolean;
  pinActive: boolean;
  promoCode: string;
  countryCode: string;
  rol: string; /// enum
  emails: string[];
  phones: string[];
  freeNotification: boolean;
  freeEmailNotificaction: boolean;
  phoneNotificaction: boolean;
  transactionBlocker: boolean;
  levelRange: number;
  createdAt: string;
  updatedAt: string;
  userPassword: string[]; // ?
  project: Project;
  contractRequest: Contract;
  productWishbuy: ProductWishbuy;
  token: string;
}

interface Project {
  id: string;
  walletId: string;
  type: string; // enum?
  name: string;
  logo: string;
  status: string;
  initial: string;
  price: number;
  amount: number;
  totalValue: number;
  dateStart: string;
  dateEnd: string;
  refundFund: number;
  passaparolaPercentage: number;
  antereumPercentage: number;
  image: string;
  email: string;
  urlWeb: string;
  urlFacebok: string;
  urlInstagram: string;
  urlYoutube: string;
  urlTiktok: string;
  urlUnika: string;
  address: string;
  isGreen: boolean;
  metadataCountry: [];
  numberStages: string;
  metadataStages: [];
  latitude: string;
  longitude: string;
  dateSale: string;
  walletAtmId: string;
  sharePercentage: number;
  parentTokenId: string;
  isNik: boolean;
  description: string;
  createdAt: string;
  updatedAt: string;
  metadataInformation: [];
  metadataInformationGeneral: [];
  metadataProjectInformation: {};
  metadataFinanceInformation: {};
  exchangeRepresentation: string;
  firstExchangePrice: string;
  percentageIncrease: string;
}

interface ProductWishbuy {
  id: string;
  productLink: string;
  link1: string;
  link2: string;
  platforms: string;
  isActive: boolean;
  joyer: boolean;
  dateResult: string;
  buyer: boolean;
  price: number;
  purchased: number;
  observation: string;
  createdAt: string;
  updatedAt: string;
}
