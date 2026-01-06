import { Module } from '@nestjs/common'
import { MulterModule } from '@nestjs/platform-express'
import { existsSync, mkdirSync } from 'fs'
import multer from 'multer'

import { UPLOAD_DIR } from 'src/shared/constants/other.constant'
import { generateRandomFilename } from 'src/shared/helpers'
import { ComicController } from './comic.controller'
import { ComicService } from './comic.service'

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_DIR)
  },
  filename: function (req, file, cb) {
    const newFilename = generateRandomFilename(file.originalname)
    cb(null, newFilename)
  },
})

@Module({
  providers: [ComicService],
  imports: [
    MulterModule.register({
      storage,
    }),
  ],
  controllers: [ComicController],
})
export class ComicModule {
  constructor() {
    if (!existsSync(UPLOAD_DIR)) {
      mkdirSync(UPLOAD_DIR, { recursive: true })
    }
  }
}
