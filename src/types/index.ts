export type User = {
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  email: string;
  id: number;
  name: string;
  phone: string;
  username: string;
  website: string;
};

export type PaginationType = {
  current: number;
  pageSize: number;
  total: number;
  totalPage: number;
  setPage: (page: number) => void;
};
