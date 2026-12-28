"""Starts moto, the practice AWS, for this lab. AWS chooses the number of a new account itself, and moto takes a random one.
Here, the new accounts get fixed example numbers from the documentation of AWS, so that your output is the same as on the page."""
import sys
from moto.core.exceptions import JsonRESTError
from moto.iam.access_control import IAMRequest
from moto.organizations import models, utils
from moto.server import main

random_number = utils.make_random_account_id
numbers = iter(["000000000000", "123456789012", "444455556666", "777788889999", "555555555555"])
utils.make_random_account_id = lambda: next(numbers, None) or random_number()

create = models.OrganizationsBackend.create_organization
def create_with_name(self, *args, **options):
    answer = create(self, *args, **options)
    self.accounts[0].name = "top"      # moto says "master"
    return answer
models.OrganizationsBackend.create_organization = create_with_name

# moto writes a refusal of these three services in a form that the AWS command line cannot read. Here it gets the form of AWS.
refuse = IAMRequest._raise_access_denied
def refuse_as_json(self):
    if self._service in ("dynamodb", "organizations", "cloudtrail"):
        raise JsonRESTError("AccessDeniedException", f"User: {self._access_key.arn} is not authorized to perform: {self._action}")
    refuse(self)
IAMRequest._raise_access_denied = refuse_as_json

main(sys.argv[1:])
