export type Transaction = {
    id: string;
    timestamp: string;
    status: 'Completed' | 'Pending' | 'Failed';
    type: string;
    value: string;
    gasSaved: string;
  };
  
  export const recentTransactions: Transaction[] = [
    {
      id: "txn-01",
      timestamp: "2 minutes ago",
      status: "Completed",
      type: "NFT Mint",
      value: "CryptoPunk #7804",
      gasSaved: "0.005 ETH",
    },
    {
      id: "txn-02",
      timestamp: "5 minutes ago",
      status: "Completed",
      type: "Token Swap",
      value: "1.2 ETH -> 3,500 USDC",
      gasSaved: "0.002 ETH",
    },
    {
      id: "txn-03",
      timestamp: "10 minutes ago",
      status: "Pending",
      type: "ENS Registration",
      value: "mywallet.eth",
      gasSaved: "0.003 ETH",
    },
    {
      id: "txn-04",
      timestamp: "1 hour ago",
      status: "Failed",
      type: "Token Swap",
      value: "200 DAI -> 0.05 ETH",
      gasSaved: "0.000 ETH",
    },
    {
      id: "txn-05",
      timestamp: "3 hours ago",
      status: "Completed",
      type: "Wallet Transfer",
      value: "Send 0.1 ETH",
      gasSaved: "0.001 ETH",
    },
  ];
  
  export const gasPriceData = [
    { time: "12 AM", gasPrice: 25 },
    { time: "3 AM", gasPrice: 22 },
    { time: "6 AM", gasPrice: 28 },
    { time: "9 AM", gasPrice: 35 },
    { time: "12 PM", gasPrice: 45 },
    { time: "3 PM", gasPrice: 40 },
    { time: "6 PM", gasPrice: 38 },
    { time: "9 PM", gasPrice: 32 },
  ];
  
  export type SponsorshipRule = {
    id: string;
    name: string;
    conditions: string;
    isActive: boolean;
  };
  
  export const sponsorshipRules: SponsorshipRule[] = [
    {
      id: "rule-01",
      name: "Free First Mint",
      conditions: "New users, contract '0xABC...'",
      isActive: true,
    },
    {
      id: "rule-02",
      name: "DAO Voter Discount",
      conditions: "Member of 'MyDAO.eth'",
      isActive: true,
    },
    {
      id: "rule-03",
      name: "Testnet Faucet",
      conditions: "Network 'Sepolia'",
      isActive: false,
    },
    {
      id: "rule-04",
      name: "Low-Value Swap Subsidy",
      conditions: "Swap value < $10",
      isActive: true,
    },
    {
      id: "rule-05",
      name: "Holiday Promo",
      conditions: "Date between 12/20-12/31",
      isActive: false,
    },
  ];
  