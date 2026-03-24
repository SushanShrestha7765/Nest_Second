import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('assignment1')
export class Student_assign {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  assignment: string;
  @Column()
  description: string;
}
