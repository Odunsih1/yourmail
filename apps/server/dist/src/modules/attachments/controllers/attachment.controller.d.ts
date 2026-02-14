import { AttachmentService } from '../services/attachment.service';
export declare class AttachmentController {
    private readonly attachmentService;
    constructor(attachmentService: AttachmentService);
    getDownloadUrl(key: string): Promise<{
        url: string;
    }>;
}
