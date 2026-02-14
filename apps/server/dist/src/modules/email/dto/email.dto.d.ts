export declare class CreateTempEmailDto {
    address?: string;
    domain: string;
}
export declare class IncomingWebhookDto {
    from: string;
    to: string;
    headers: any;
    rawHtml: string;
    rawText: string;
}
