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
exports.EmailController = void 0;
const common_1 = require("@nestjs/common");
const email_service_1 = require("../services/email.service");
const email_dto_1 = require("../dto/email.dto");
const swagger_1 = require("@nestjs/swagger");
let EmailController = class EmailController {
    emailService;
    constructor(emailService) {
        this.emailService = emailService;
    }
    async receiveWebhook(payload) {
        return this.emailService.processIncomingWebhook(payload);
    }
    async createTempEmail(dto) {
        return this.emailService.createTempEmail(dto);
    }
};
exports.EmailController = EmailController;
__decorate([
    (0, common_1.Post)('webhook/receive'),
    (0, swagger_1.ApiOperation)({ summary: 'Webhook endpoint for Cloudflare Email Routing' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [email_dto_1.IncomingWebhookDto]),
    __metadata("design:returntype", Promise)
], EmailController.prototype, "receiveWebhook", null);
__decorate([
    (0, common_1.Post)('temp'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new temporary email address' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [email_dto_1.CreateTempEmailDto]),
    __metadata("design:returntype", Promise)
], EmailController.prototype, "createTempEmail", null);
exports.EmailController = EmailController = __decorate([
    (0, swagger_1.ApiTags)('Email'),
    (0, common_1.Controller)('email'),
    __metadata("design:paramtypes", [email_service_1.EmailService])
], EmailController);
//# sourceMappingURL=email.controller.js.map