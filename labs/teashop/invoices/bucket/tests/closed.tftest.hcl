# Runs with no cloud and no sign-in: a stand-in answers in place of AWS.
mock_provider "aws" {}

run "the_invoices_are_closed" {
  command = plan

  assert {
    condition = alltrue([
      aws_s3_bucket_public_access_block.invoices.block_public_acls,
      aws_s3_bucket_public_access_block.invoices.ignore_public_acls,
      aws_s3_bucket_public_access_block.invoices.block_public_policy,
      aws_s3_bucket_public_access_block.invoices.restrict_public_buckets,
    ])
    error_message = "All four switches of the block must be on."
  }
}
