type ApiAccount = {
  balance: number;
};

type ApiSender = {
  last_name: string;
};

export type ApiTransaction = {
  id: string;
  amount: number;
  account_name: string;
  account: ApiAccount;
  sender: ApiSender;
  has_3DS: boolean;
};