import { ConfigService } from '@nestjs/config';
export declare class AttachmentService {
    private configService;
    private readonly logger;
    private s3Client;
    private bucketName;
    constructor(configService: ConfigService);
    uploadFile(key: string, body: Buffer, contentType: string): Promise<string>;
    getPresignedUrl(key: string): Promise<string>;
}
