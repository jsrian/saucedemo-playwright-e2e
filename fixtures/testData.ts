export const USERS = {
  standard: {
    username: process.env.SAUCEDEMO_USER ?? 'standard_user',
    password: process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
  emptyUsername: {
    username: '',
    password: process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce',
  },
} as const;

export const LOGIN_ERRORS = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials:
    'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
} as const;

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
} as const;

export const CHECKOUT_CUSTOMER = {
  firstName: 'José',
  lastName: 'Rian',
  postalCode: '58051-900',
} as const;
