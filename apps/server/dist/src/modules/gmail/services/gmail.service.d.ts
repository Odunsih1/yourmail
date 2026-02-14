import { ConfigService } from '@nestjs/config';
export declare class GmailService {
    private configService;
    private readonly logger;
    private oauth2Client;
    constructor(configService: ConfigService);
    generateAuthUrl(): any;
    getTokens(code: string): Promise<any>;
    exportEmailToGmail(refreshToken: string, emailData: any): Promise<boolean>;
}
