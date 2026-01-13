import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { candidate } from './entity/candidates.entity';
import { ILike, Repository } from 'typeorm';
import { CreateCandidateDto } from './dto/create-candidate.dto';

@Injectable()
export class CandidateService {
  constructor(
    @InjectRepository(candidate)
    private repo: Repository<candidate>,
  ) {}

  create(dto: CreateCandidateDto) {
    console.log(dto);
    return this.repo.save(dto);
  }

  find(search = '', page = 1) {
    return this.repo.findAndCount({
      where: [{ name: ILike(`%${search}%`) }, { email: ILike(`%${search}%`) }],
      take: 10,
      skip: (page - 1) * 10,
    });
  }
}
