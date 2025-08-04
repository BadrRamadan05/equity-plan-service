const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const slugify = require('slugify');
const s3 = new S3Client({ region: process.env.AWS_REGION });

async function uploadToS3(buffer, orgName) {
  const key = `${slugify(orgName)}-equity-plan.pdf`;

  const command = new PutObjectCommand({
    Bucket: process.env.S3_BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: 'application/pdf',
    ACL: 'public-read'
  });

  await s3.send(command);

  return `https://${process.env.S3_BUCKET_NAME}.s3.amazonaws.com/${key}`;
}

module.exports = uploadToS3;
