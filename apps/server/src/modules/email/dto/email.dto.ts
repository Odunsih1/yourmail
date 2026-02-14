import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateTempEmailDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional() // Optional because it can be auto-generated
  address?: string;

  @IsString()
  @IsNotEmpty()
  domain: string;
}

export class IncomingWebhookDto {
  // Define fields based on Cloudflare Email Routing webhook payload
  @IsString()
  @IsNotEmpty()
  from: string;

  @IsString()
  @IsNotEmpty()
  to: string;

  @IsOptional()
  headers: any; // Simplified for now

  @IsString()
  rawHtml: string;

  @IsString()
  rawText: string;
}
