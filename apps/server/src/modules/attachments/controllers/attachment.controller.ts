import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AttachmentService } from '../services/attachment.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Attachments')
@Controller('attachments')
export class AttachmentController {
  constructor(private readonly attachmentService: AttachmentService) {}

  @Get(':key/download')
  @ApiOperation({ summary: 'Get presigned URL for attachment download' })
  async getDownloadUrl(@Param('key') key: string) {
    const url = await this.attachmentService.getPresignedUrl(key);
    return { url };
  }
}
