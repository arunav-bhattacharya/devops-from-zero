# What the pipeline needs before it can work: a bucket for the state, and two roles (roles.tf).
# A person applies this folder. The pipeline has no right to change it.
terraform {
  required_version = ">= 1.11"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "eu-central-1"
}

data "aws_caller_identity" "me" {}

# trivy:ignore:AWS-0089 A log of each read needs one more bucket. Later.
resource "aws_s3_bucket" "state" {
  bucket = "teashop-state-${data.aws_caller_identity.me.account_id}"
}

resource "aws_s3_bucket_public_access_block" "state" {
  bucket                  = aws_s3_bucket.state.id
  block_public_acls       = true
  ignore_public_acls      = true
  block_public_policy     = true
  restrict_public_buckets = true
}

# With versions, an older state can come back after a fault.
resource "aws_s3_bucket_versioning" "state" {
  bucket = aws_s3_bucket.state.id
  versioning_configuration {
    status = "Enabled"
  }
}

# trivy:ignore:AWS-0132 S3 has the keys. Our own key costs money.
resource "aws_s3_bucket_server_side_encryption_configuration" "state" {
  bucket = aws_s3_bucket.state.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}
