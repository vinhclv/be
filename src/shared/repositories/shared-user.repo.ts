import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/shared/services/prisma.service'
import { UserType } from '../models/shared-user.model'

@Injectable()
export class SharedUserRepository {
  constructor(private readonly pismaService: PrismaService) {}

  findUnique(uniqueObject: { email: string } | { id: string }): Promise<UserType | null> {
    return this.pismaService.user.findUnique({
      where: uniqueObject,
    })
  }
}
