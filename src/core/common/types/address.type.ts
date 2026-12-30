type Cordinate = {
  lat: number;
  lng: number;
};

type Address = {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  cordinate: Cordinate;
};

export type { Address, Cordinate };
