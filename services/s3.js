const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const s3 = new S3Client({ region: process.env.AWS_REGION });

async function uploadBufferGetSignedUrl({ buffer, key, contentType = 'text/csv', expiresIn = 3600 }) {
  // 1) upload
  await s3.send(new PutObjectCommand({
    Bucket: process.env.S3_BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: contentType
  }));

  // 2) presigned GET url (time-limited)
  const url = await getSignedUrl(
    s3,
    new GetObjectCommand({ Bucket: process.env.S3_BUCKET_NAME, Key: key }),
    { expiresIn } // seconds
  );
  return url;
}

module.exports = { uploadBufferGetSignedUrl };
