import { BadRequestException, Body, Controller, HttpCode, Inject, Post } from '@nestjs/common';
import { z } from 'zod';
import { MeetingsService } from './meetings.service';

const input = z.object({ transcript: z.string().trim().min(1).max(20_000) });

@Controller('meetings')
export class MeetingsController {
  constructor(@Inject(MeetingsService) private readonly meetings: MeetingsService) {}

  @Post('summarize')
  @HttpCode(200)
  async summarize(@Body() body: unknown) {
    const parsed = input.safeParse(body);
    if (!parsed.success) throw new BadRequestException('Введите от 1 до 20 000 символов.');
    return this.meetings.summarize(parsed.data.transcript);
  }
}
