const AWS = require("aws-sdk");

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: "us-east-1" 
});

const s3 = new AWS.S3();


const uploadReport = async (fileContent, fileName) => {
  const params = {
    Bucket: "expense-dashboard-bucket",
    Key: fileName,
    Body: fileContent,
    ContentType: "application/pdf"
  };
  await s3.upload(params).promise();
};