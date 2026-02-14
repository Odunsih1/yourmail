import { PrismaService } from '../../../prisma/prisma.service';
import { CreateTempEmailDto } from '../dto/email.dto';
export declare class EmailService {
    private prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    createTempEmail(dto: CreateTempEmailDto, userId?: string): Promise<any>;
    private generateRandomAddress;
    processIncomingWebhook(payload: any): Promise<{
        success: boolean;
    }>;
}
