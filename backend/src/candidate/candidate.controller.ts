import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { CandidateService } from './candidate.service';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { JwtGuard } from 'src/auth/jwt-guard';

@Controller('candidate')
export class CandidateController {
  constructor(private service: CandidateService) {}

  @UseGuards(JwtGuard)
  @Get()
  async get(@Query('search') search = '', @Query('page') page = '1') {
    const [data, total] = await this.service.find(search, Number(page));
    return { data, total };
  }

  @UseGuards(JwtGuard)
  @Post()
  create(@Body() dto: CreateCandidateDto) {
    return this.service.create(dto);
  }
}
