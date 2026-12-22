import { createSlice } from "@reduxjs/toolkit";

const testData = [
  {
    id: 1,
    icon_name: "shop",
    name: "International Business",
    data_provider: "salesforce",

    provider_config: {
      salesforce_url: "https://example.my.salesforce.com",
    },

    balance: 1250000,
    daily_profit: 125000,
    monthly_profit: -32500,
    yearly_profit: 48750,
    weekly_profit: 685000,
  },

  {
    id: 2,
    icon_name: "cart-large",
    name: "Investment Portfolio",
    data_provider: "mysql",

    provider_config: {
      host: "localhost",
      port: 3306,
      database_name: "investment_db",
      username: "admin",
      password: "mock_mysql_password",
    },

    balance: 24850,
    daily_profit: 1250,
    monthly_profit: 640,
    yearly_profit: 3200,
    weekly_profit: 4200,
  },

  {
    id: 3,
    icon_name: "chart-square",
    name: "Crypto Wallet",
    data_provider: "custom_api",

    provider_config: {
      api_endpoint: "https://api.example.com/crypto",
      api_key: "mock_crypto_api_key",
    },

    balance: 8420,
    daily_profit: -230,
    monthly_profit: -850,
    yearly_profit: 90,
    weekly_profit: -1250,
  },

  {
    id: 4,
    icon_name: "graph-up",
    name: "Emergency Fund",
    data_provider: "postgresql",

    provider_config: {
      host: "localhost",
      port: 5432,
      database_name: "emergency_fund_db",
      username: "admin",
      password: "mock_postgres_password",
    },

    balance: 12000,
    daily_profit: 0,
    monthly_profit: 0,
    yearly_profit: 0,
    weekly_profit: 0,
  },

  {
    id: 5,
    icon_name: "wallet-money",
    name: "Stock Portfolio",
    data_provider: "postgresql",

    provider_config: {
      host: "192.168.1.100",
      port: 5432,
      database_name: "stock_portfolio_db",
      username: "portfolio_user",
      password: "mock_stock_password",
    },

    balance: 45700,
    daily_profit: 2400,
    monthly_profit: 1180,
    yearly_profit: 5600,
    weekly_profit: 7800,
  },

  {
    id: 6,
    icon_name: "database",
    name: "Trading Account",
    data_provider: "custom_api",

    provider_config: {
      api_endpoint: "https://api.example.com/trading",
      api_key: "mock_trading_api_key",
    },

    balance: 6320,
    daily_profit: -420,
    monthly_profit: -175,
    yearly_profit: -85,
    weekly_profit: -2100,
  },

  {
    id: 7,
    icon_name: "users-group-rounded",
    name: "Business Revenue",
    data_provider: "hubspot",

    provider_config: {
      portal_id: "12345678",
    },

    balance: 18250,
    daily_profit: 950,
    monthly_profit: -300,
    yearly_profit: 120,
    weekly_profit: 5600,
  },

  {
    id: 8,
    icon_name: "buildings",
    name: "Travel Savings",
    data_provider: "shopify",

    provider_config: {
      store_url: "travel-savings.myshopify.com",
    },

    balance: 125.75,
    daily_profit: 12,
    monthly_profit: -4,
    yearly_profit: 35,
    weekly_profit: 85,
  },

  {
    id: 9,
    icon_name: "target",
    name: "Online Store",
    data_provider: "shopify",

    provider_config: {
      store_url: "online-store.myshopify.com",
    },

    balance: 58200,
    daily_profit: 3200,
    monthly_profit: 1450,
    yearly_profit: 8200,
    weekly_profit: 11200,
  },
];

const initialState = {
  data: testData,
  chosenId: null,
};

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    addData(state, action) {
      state.data.push(action.payload);
    },

    deleteData(state, action) {
      state.data = state.data.filter((row) => row.id !== action.payload);
    },

    editData(state, action) {
      const { id, newData } = action.payload;
      state.data = state.data.map((item) =>
        item.id === id ? { ...item, ...newData } : item,
      );
    },

    choseData(state, action) {
      state.chosenId = action.payload.id;
    },
  },
});
export default dataSlice.reducer;
export const { addData, deleteData, editData, choseData } = dataSlice.actions;
