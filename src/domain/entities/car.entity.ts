import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  BeforeInsert,
  Index,
} from 'typeorm';
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';
import slugify from 'slugify';
import { UserEntity } from './user.entity';
import { BookingEntity } from './booking.entity';
import { CarType } from '../../core/common/enums/cartype.enum';

@Entity('cars')
@Index(['brand', 'createdAt'])
export class CarEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @IsNotEmpty()
  @IsString()
  @Column({ length: 50 })
  title: string;

  @Column({ length: 100 })
  @IsString()
  brand: string;

  @Column()
  model: string;

  @Column()
  year: number;

  @Column('float')
  @IsNumber()
  pricePerDay: number;

  @Column({
    type: 'enum',
    enum: CarType,
    default: CarType.SUV,
  })
  type: CarType;

  @Column({ type: 'json', nullable: true })
  address: Record<string, any> | null;

  @Column({ default: false })
  isAvailable: boolean;

  @Column({ type: 'json', nullable: true })
  images: string[] | null;

  @Column({ type: 'uuid' })
  ownerId: string;

  @ManyToOne(() => UserEntity, (user) => user.cars, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'ownerId' })
  owner: UserEntity;

  @OneToMany(() => BookingEntity, (booking) => booking.car)
  bookings: BookingEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @Column({ unique: true })
  slug: string;

  @BeforeInsert()
  generateSlug(): void {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const sec = String(now.getSeconds()).padStart(2, '0');
    const timeSuffix = `${day}${hour}${min}${sec}`;

    this.slug = slugify(`${this.brand} ${this.model} ${timeSuffix}`, {
      lower: true,
      strict: true,
    });
  }
}
