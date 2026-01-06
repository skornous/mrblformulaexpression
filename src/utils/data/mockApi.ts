import type { ApiTransaction } from "./api.types";

type Account = {
  balance: number;
};

type Sender = {
  lastName: string;
};

export type Transaction = {
  id: string;
  amount: number;
  account: Account;
  sender: Sender;
  has3DS: boolean;
};

export const formatDataFromApi = (data: ApiTransaction): Transaction => {
  return {
    id: data.id,
    amount: data.amount,
    account: {
      balance: data.account.balance,
    },
    sender: {
      lastName: data.sender.last_name,
    },
    has3DS: data.has_3DS,
  };
};
