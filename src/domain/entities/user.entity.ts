import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

import { CarEntity } from './car.entity.js';
import { BookingEntity } from './booking.entity.js';
import { Role } from '../../core/common/enums/user.roles.enum.js';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 50,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 25,
    nullable: false,
    unique: true,
  })
  username: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  password: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.USER,
  })
  role: Role;

  @Column({
    type: 'varchar',
    nullable: true,
  })
  avatar: string | null;

  @Column({
    type: 'json',
    nullable: true,
  })
  address: Record<string, any> | null;

  @Column({
    type: 'varchar',
    nullable: true,
  })
  phone: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => CarEntity, (car) => car.owner)
  cars: CarEntity[];

  @OneToMany(() => BookingEntity, (booking) => booking.user)
  bookings: BookingEntity[];

  isAdmin(): boolean {
    return this.role === Role.ADMIN;
  }

  isProvider(): boolean {
    return this.role === Role.PROVIDER;
  }
}
