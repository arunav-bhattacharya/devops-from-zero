# For practice with no AWS account: invented keys, and no call to AWS.
# Remove this file before you work with a real account.
provider "aws" {
  access_key                  = "practice"
  secret_key                  = "practice"
  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true
}
