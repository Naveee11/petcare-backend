const AWS = require('aws-sdk');

const spacesEndpoint = new AWS.Endpoint(`${process.env.DO_REGION}.digitaloceanspaces.com`);
const s3 = new AWS.S3({
    endpoint: spacesEndpoint,
    accessKeyId: process.env.DO_ACCESS_KEY,
    secretAccessKey: process.env.DO_SECRET_KEY
});

module.exports = s3;
