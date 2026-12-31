terraform {
	required_version = ">= 1.13.2"

	backend "s3" {
		key    = "personal/terraform.tfstate"
		bucket = "codermarcos-zone-state"
		region = "us-east-1"
	}

	required_providers {
		aws = {
			source  = "hashicorp/aws"
			version = "~> 6.0"
		}
		null  = {}
		local = {}
	}
}
