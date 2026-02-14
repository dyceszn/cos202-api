export interface CustomerType {
  id: number;
  firstName: string;
  surname: string;
  middleName: string;
  dateOfBirth: string;
  homeAddress: string;
  dateOfRegistration: string;
  order?: number[]; // Optional property for ordering
}

export const Customers: CustomerType[] = [
  {
    id: 1,
    firstName: 'John',
    surname: 'Doe',
    middleName: 'Michael',
    dateOfBirth: '2002-08-15',
    homeAddress: '123 Palm Street, Victoria Island, Lagos, Nigeria',
    dateOfRegistration: '2025-01-10',
    order: [1, 2, 3], // Example order array
  },
];

export interface OrderType {
  id: number;
  customerId: number;
  orderDate: string;
  menuItemOrdered: string;
  specialInstructions: string;
  paymentMethod: string;
  nextReservationDate: string;
}

export const Orders: OrderType[] = [
  {
    id: 1,
    customerId: 1,
    orderDate: '2025-06-09',
    menuItemOrdered: 'Jollof Rice with Grilled Chicken',
    specialInstructions: 'No pepper, extra plantains',
    paymentMethod: 'Credit Card',
    nextReservationDate: '2025-06-17',
  },
];
