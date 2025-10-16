import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as s3 from "aws-cdk-lib/aws-s3";

export class FirstCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const bucket = new s3.Bucket(this, "MyFirstCdkProjectBucket", {});

    new cdk.CfnOutput(this, "BucketName", {
      value: bucket.bucketName,
      description: "This is the name of the S3 bucket",
    });

    const bucket2 = new s3.Bucket(this, "MySecondCdkProjectBucket", {
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      bucketName: "my-second-cdk-project-bucket-123456789012",
      autoDeleteObjects: true,
      publicReadAccess: true,
      websiteIndexDocument: "index.html",
      blockPublicAccess: new s3.BlockPublicAccess({
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      }),
    });
  }
}
