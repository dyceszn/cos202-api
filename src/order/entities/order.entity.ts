import { CustomerEntity } from '../../customer/entities/customer.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'orders' })
export class OrderEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CustomerEntity, (customer) => customer.orders, {
    eager: true,
  })
  customer: CustomerEntity;

  @Column({ type: 'date' })
  orderDate: string;

  @Column()
  menuItemOrdered: string;

  @Column()
  specialInstructions: string;

  @Column()
  paymentMethod: string;

  @Column({ type: 'date' })
  nextReservationDate: string;
}
