"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttachmentController = void 0;
const common_1 = require("@nestjs/common");
const attachment_service_1 = require("../services/attachment.service");
const swagger_1 = require("@nestjs/swagger");
let AttachmentController = class AttachmentController {
    attachmentService;
    constructor(attachmentService) {
        this.attachmentService = attachmentService;
    }
    async getDownloadUrl(key) {
        const url = await this.attachmentService.getPresignedUrl(key);
        return { url };
    }
};
exports.AttachmentController = AttachmentController;
__decorate([
    (0, common_1.Get)(':key/download'),
    (0, swagger_1.ApiOperation)({ summary: 'Get presigned URL for attachment download' }),
    __param(0, (0, common_1.Param)('key')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttachmentController.prototype, "getDownloadUrl", null);
exports.AttachmentController = AttachmentController = __decorate([
    (0, swagger_1.ApiTags)('Attachments'),
    (0, common_1.Controller)('attachments'),
    __metadata("design:paramtypes", [attachment_service_1.AttachmentService])
], AttachmentController);
//# sourceMappingURL=attachment.controller.js.map