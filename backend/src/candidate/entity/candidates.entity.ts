import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
@Entity('candidates')
@Index('IDX_CANDIDATE_NAME', ['name'])
@Index('IDX_CANDIDATE_EMAIL', ['email'])
export class candidate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column()
  experienceYears: string;
}
