export abstract class UploadFileServiceAbstract {
  abstract uploadedFile({
    filename,
    filepath,
    contentType,
  }: {
    filename: string
    filepath: string
    contentType: string
  }): Promise<any>

  abstract deleteFileFromPublicBucket(key: string): Promise<void>
  abstract getPresignedUrls(
    files: { fileName: string; fileType: string }[],
  ): Promise<{ fileName: string; uploadUrl: string; fileUrl: string }[]>
}
