import { Controller, Get, Query, UseGuards, Req, Res } from '@nestjs/common';
import { GmailService } from '../services/gmail.service';
import { ApiTags } from '@nestjs/swagger';
import { Response } from 'express';

@ApiTags('Gmail')
@Controller('gmail')
export class GmailController {
  constructor(private readonly gmailService: GmailService) {}

  @Get('auth/url')
  getAuthUrl() {
    return { url: this.gmailService.generateAuthUrl() };
  }

  @Get('auth/callback')
  async callback(@Query('code') code: string, @Res() res: Response) {
    const tokens = await this.gmailService.getTokens(code);
    // In real app: Store tokens in DB for the logged-in user
    // return tokens;
    res.json(tokens);
  }
}
