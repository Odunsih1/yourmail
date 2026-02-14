import { EmailService } from '../services/email.service';
import { CreateTempEmailDto, IncomingWebhookDto } from '../dto/email.dto';
export declare class EmailController {
    private readonly emailService;
    constructor(emailService: EmailService);
    receiveWebhook(payload: IncomingWebhookDto): Promise<{
        success: boolean;
    }>;
    createTempEmail(dto: CreateTempEmailDto): Promise<any>;
}
