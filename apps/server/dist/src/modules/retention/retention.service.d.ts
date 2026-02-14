import { PrismaService } from '../../prisma/prisma.service';
export declare class RetentionService {
    private prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    handleCron(): Promise<void>;
}
