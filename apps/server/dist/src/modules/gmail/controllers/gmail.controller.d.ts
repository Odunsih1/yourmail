import { GmailService } from '../services/gmail.service';
import { Response } from 'express';
export declare class GmailController {
    private readonly gmailService;
    constructor(gmailService: GmailService);
    getAuthUrl(): {
        url: any;
    };
    callback(code: string, res: Response): Promise<void>;
}
