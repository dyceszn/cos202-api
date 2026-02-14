import { OrderEntity } from '../../order/entities/order.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'customers' })
export class CustomerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  surname: string;

  @Column()
  middleName: string;

  @Column({ type: 'date' })
  dateOfBirth: string;

  @Column()
  homeAddress: string;

  @Column({ type: 'date' })
  dateOfRegistration: string;

  @Column({ default: true })
  _23120111011: boolean;

  @OneToMany(() => OrderEntity, (order) => order.customer)
  orders: OrderEntity[]; // Relationship with OrderController entity
}
