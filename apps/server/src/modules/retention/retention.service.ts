import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class RetentionService {
  private readonly logger = new Logger(RetentionService.name);

  constructor(private prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_HOUR)
  async handleCron() {
    this.logger.debug('Running retention cleanup job...');
    const now = new Date();

    // 1. Mark expired emails
    // In real world, we might use a partition drop instead of update/delete for massive scale
    const result = await this.prisma.tempEmail.updateMany({
      where: {
        expiresAt: { lt: now },
        status: 'active',
      },
      data: {
        status: 'expired',
      },
    });

    this.logger.debug(`Marked ${result.count} emails as expired.`);
  }
}
