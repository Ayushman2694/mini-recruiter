import { Module } from '@nestjs/common';
import { CandidateController } from './candidate.controller';
import { CandidateService } from './candidate.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { candidate } from './entity/candidates.entity';

@Module({
  imports: [TypeOrmModule.forFeature([candidate])],
  controllers: [CandidateController],
  providers: [CandidateService],
})
export class CandidateModule {}
