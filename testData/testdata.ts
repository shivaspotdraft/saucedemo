export const invalidUser= {
  invalidCreds:{
    username: 'invalid_user',
    password: 'invalid_password'
  },
  lockedOutUser:{
    username: 'locked_out_user',    
    password: 'secret_sauce'
  },
  emptyUsername:{
    username: '',
    password: 'secret_sauce'
  },
  emptyPassword:{
    username: 'standard_user',
    password: ''
  }
};

export const errorMessages = {
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  emptyUsername: 'Epic sadface: Username is required',
  emptyPassword: 'Epic sadface: Password is required'
};

export const PRODUCTS = {
  'Sauce Labs Backpack': {
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: '$29.99'
  },
  'Sauce Labs Bike Light': {
    description: 'A red light isn\'t the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.',
    price: '$9.99'
  },
  'Sauce Labs Bolt T-Shirt': {
    description: 'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.',
    price: '$15.99'
  },
  'Sauce Labs Fleece Jacket': {
    description: 'It\'s not every day that you come across a midnight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.',
    price: '$49.99'
  },
  'Sauce Labs Onesie': {
    description: 'Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.',
    price: '$7.99'
  },
  'Test.allTheThings() T-Shirt (Red)': {
    description: 'This classic Sauce Labs t-shirt is perfect to wear when cozing up to your keyboard to automate a few tests. Super-soft and comfy ringspun cotton.',
    price: '$15.99'
  }
};
;