import { Global, Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { AccessTokenGuard } from './guards/access-token.guard'
import { APIKeyGuard } from './guards/api-key.guard'
import { AuthenticationGuard } from './guards/authentication.guard'
import { SharedUserRepository } from './repositories/shared-user.repo'
import { EmailService } from './services/email.service'
import { UploadFileServiceR2 } from './services/files/upload-file-s3.service'
import { UploadFileServiceAbstract } from './services/files/upload-file.abstract'
import { HashingService } from './services/hashing.service'
import { PrismaService } from './services/prisma.service'
import { TokenService } from './services/token.service'

const sharedServices = [PrismaService, HashingService, TokenService, SharedUserRepository, EmailService]

@Global() // global mode
@Module({
  providers: [
    ...sharedServices,
    AccessTokenGuard,
    APIKeyGuard,
    {
      provide: 'APP_GUARD',
      useClass: AuthenticationGuard,
    },
    {
      provide: UploadFileServiceAbstract,
      useClass: UploadFileServiceR2,
    },
  ],
  exports: [...sharedServices, UploadFileServiceAbstract], // global mode phải có exports
  imports: [JwtModule], //JwtModule là 1module, nên phải imports ở đây
})
export class SharedModule {}
