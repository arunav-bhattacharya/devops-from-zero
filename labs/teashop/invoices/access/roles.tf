# AWS trusts the passes of GitHub. An account has this block one time.
resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

locals {
  # The name of the repository, as it stands on the pass. The numbers are
  # the IDs of the owner and of the repository. Write your own ones here.
  repo = "repo:teashop@1234567/invoices@7654321"

  # Who may borrow which role.
  who = {
    teashop-plan = [
      "${local.repo}:pull_request",
      "${local.repo}:ref:refs/heads/main",
    ]
    teashop-apply = [
      "${local.repo}:environment:production",
    ]
  }

  invoices = "arn:aws:s3:::teashop-invoices-${data.aws_caller_identity.me.account_id}"
  state    = aws_s3_bucket.state.arn
}

# The trust policy: who may borrow the role.
data "aws_iam_policy_document" "trust" {
  for_each = local.who

  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]
    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }
    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = each.value
    }
  }
}

resource "aws_iam_role" "github" {
  for_each           = local.who
  name               = each.key
  assume_role_policy = data.aws_iam_policy_document.trust[each.key].json
}

# What the plan may do: read the settings of the bucket, and the state.
# It cannot read an invoice.
data "aws_iam_policy_document" "plan" {
  statement {
    actions = [
      "s3:GetAccelerateConfiguration",
      "s3:GetBucket*",
      "s3:GetEncryptionConfiguration",
      "s3:GetLifecycleConfiguration",
      "s3:GetReplicationConfiguration",
      "s3:ListBucket",
      "s3:ListTagsForResource",
    ]
    resources = [local.invoices]
  }
  statement {
    actions   = ["s3:ListBucket"]
    resources = [local.state]
  }
  statement {
    actions   = ["s3:GetObject"]
    resources = ["${local.state}/invoices.tfstate"]
  }
}

# What the apply may do more: change these settings, and write the state and its lock.
data "aws_iam_policy_document" "apply" {
  source_policy_documents = [data.aws_iam_policy_document.plan.json]

  statement {
    actions = [
      "s3:PutBucketPublicAccessBlock",
      "s3:PutBucketVersioning",
      "s3:PutEncryptionConfiguration",
      "s3:PutLifecycleConfiguration",
    ]
    resources = [local.invoices]
  }
  statement {
    actions   = ["s3:PutObject"]
    resources = ["${local.state}/invoices.tfstate"]
  }
  statement {
    actions   = ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"]
    resources = ["${local.state}/invoices.tfstate.tflock"]
  }
}

resource "aws_iam_role_policy" "github" {
  for_each = {
    teashop-plan  = data.aws_iam_policy_document.plan.json
    teashop-apply = data.aws_iam_policy_document.apply.json
  }
  name   = "terraform"
  role   = aws_iam_role.github[each.key].id
  policy = each.value
}

output "roles" {
  value = { for name, role in aws_iam_role.github : name => role.arn }
}
