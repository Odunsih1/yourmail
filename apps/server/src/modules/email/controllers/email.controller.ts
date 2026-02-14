import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { EmailService } from '../services/email.service';
import { CreateTempEmailDto, IncomingWebhookDto } from '../dto/email.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Email')
@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('webhook/receive')
  @ApiOperation({ summary: 'Webhook endpoint for Cloudflare Email Routing' })
  async receiveWebhook(@Body() payload: IncomingWebhookDto) {
    return this.emailService.processIncomingWebhook(payload);
  }

  @Post('temp')
  @ApiOperation({ summary: 'Create a new temporary email address' })
  async createTempEmail(@Body() dto: CreateTempEmailDto) {
    return this.emailService.createTempEmail(dto);
  }
}
