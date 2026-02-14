import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service'; // Assuming we have a global PrismaService
import { CreateTempEmailDto } from '../dto/email.dto';
import * as crypto from 'crypto';
import { TempEmailStatus } from '@prisma/client';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(private prisma: PrismaService) {}

  async createTempEmail(dto: CreateTempEmailDto, userId?: string) {
    const address = dto.address || this.generateRandomAddress();
    const fullAddress = `${address}@${dto.domain}`;

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 1); // Default 1 day expiry

    return this.prisma.tempEmail.create({
      data: {
        address: fullAddress,
        domain: dto.domain,
        expiresAt: expiresAt,
        retentionDays: 1,
        status: TempEmailStatus.active,
        userId: userId,
      },
    });
  }

  private generateRandomAddress(): string {
    return crypto.randomBytes(4).toString('hex');
  }

  async processIncomingWebhook(payload: any) {
    this.logger.log(
      `Processing incoming email from ${payload.from} to ${payload.to}`,
    );
    // Logic to parse, store, and trigger jobs
    // 1. Find TempEmail
    // 2. Save EmailMessage
    // 3. Trigger Gmail Export if enabled
    return { success: true };
  }
}
