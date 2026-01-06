import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { Upload } from '@aws-sdk/lib-storage'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { Injectable } from '@nestjs/common'
import { readFileSync } from 'fs'
import mime from 'mime'
import sharp from 'sharp'
import envConfig from 'src/shared/config'
import { UploadFileServiceAbstract } from './upload-file.abstract'

@Injectable()
export class UploadFileServiceR2 implements UploadFileServiceAbstract {
  private s3_client: S3Client

  constructor() {
    this.s3_client = new S3Client({
      region: 'auto',
      endpoint: `https://${envConfig.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: envConfig.R2_ACCESS_KEY_ID,
        secretAccessKey: envConfig.R2_SECRET_ACCESS_KEY,
      },
    })
  }

  async deleteFileFromPublicBucket(key: string) {
    await this.s3_client.send(
      new DeleteObjectCommand({
        Bucket: envConfig.R2_BUCKET,
        Key: key,
      }),
    )
  }

  createPresignedUrlWithClient(filename: string) {
    const contentType = mime.lookup(filename) || 'application/octet-stream'
    const command = new PutObjectCommand({ Bucket: envConfig.R2_BUCKET, Key: filename, ContentType: contentType })
    return getSignedUrl(this.s3_client, command, { expiresIn: 10 })
  }

  async getPresignedUrls(files: { fileName: string; fileType: string }[]) {
    const results = await Promise.all(
      files.map(async (file) => {
        const key = `chapters/${Date.now()}-${file.fileName}`
        const command = new PutObjectCommand({
          Bucket: envConfig.R2_BUCKET,
          Key: key,
          ContentType: file.fileType,
        })

        const uploadUrl = await getSignedUrl(this.s3_client, command, { expiresIn: 3600 })

        return {
          fileName: file.fileName,
          uploadUrl, // Link để Client dùng để PUT file
          fileUrl: `${envConfig.R2_PUBLIC_URL}/${key}`, // Link để lưu vào DB sau khi upload xong
        }
      }),
    )

    return results
  }

  async uploadedFile({ filename, filepath, contentType }: { filename: string; filepath: string; contentType: string }) {
    const file = readFileSync(filepath)
    const buffer = await sharp(file)
      .webp({
        quality: 75,
        effort: 6, // 0–6 (càng cao càng nén tốt)
      })
      .toBuffer()

    const parallelUploads3 = new Upload({
      client: this.s3_client,
      params: {
        Bucket: envConfig.R2_BUCKET,
        Key: filename,
        Body: buffer,
        ContentType: contentType,
      },
      tags: [],
      queueSize: 4,
      partSize: 1024 * 1024 * 5,
      leavePartsOnError: false,
    })
    return parallelUploads3.done()
  }
}
