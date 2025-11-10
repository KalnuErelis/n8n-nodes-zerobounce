# n8n-nodes-zerobounce

This is an n8n community node that lets you use ZeroBounce email validation in your n8n workflows.

[ZeroBounce](https://www.zerobounce.net/) is an email validation and deliverability service that helps you verify email addresses, reduce bounce rates, and improve email marketing performance.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

## Table of Contents

- [Installation](#installation)
- [Operations](#operations)
- [Credentials](#credentials)
- [Compatibility](#compatibility)
- [Usage](#usage)
- [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

### Community Node Installation

1. Go to **Settings > Community Nodes** in your n8n instance
2. Click **Install** 
3. Enter `n8n-nodes-zerobounce` in the npm package name field
4. Click **Install**

### Manual Installation

To use this node locally or for development:

```bash
npm install n8n-nodes-zerobounce
```

## Operations

The ZeroBounce node supports the following operations:

| Operation | Description |
|-----------|-------------|
| **Validate Email** | Validate a single email address and get detailed validation results |
| **Get Credits** | Check your remaining API credits |
| **Get API Usage** | Get API usage statistics for a date range |
| **Activity Data** | Get activity data for an email address |
| **Batch Validate** | Submit a batch of emails for validation |
| **Check Batch Status** | Check the status of a batch validation job |
| **Get Batch Result** | Get the results of a completed batch validation |
| **Delete Batch** | Delete a batch file from ZeroBounce servers |

## Credentials

To use this node, you need a ZeroBounce API key:

1. Sign up for a [ZeroBounce account](https://www.zerobounce.net/members/register/)
2. Navigate to your dashboard and generate an API key
3. In n8n, create new **ZeroBounce API** credentials
4. Paste your API key into the credentials

The credential test will verify your API key by checking your credit balance.

## Compatibility

- Tested with n8n version 1.50.0 and above
- Requires Node.js 18.17.0 or higher

## Usage

### Validate a Single Email

1. Add the **ZeroBounce** node to your workflow
2. Select **Validate Email** operation
3. Enter the email address you want to validate
4. Optionally provide an IP address for additional validation
5. Execute the workflow

The response includes:
- Validation status (valid, invalid, catch-all, unknown, spamtrap, abuse, do_not_mail)
- Email quality score
- Additional email information (did you mean suggestions, free/disposable/role flags, etc.)

### Check API Credits

1. Add the **ZeroBounce** node to your workflow
2. Select **Get Credits** operation
3. Execute the workflow to see your remaining credits

### Batch Email Validation

1. Add the **ZeroBounce** node to your workflow
2. Select **Batch Validate** operation
3. Provide a JSON array of emails:
   ```json
   [
     {"email": "test1@example.com"},
     {"email": "test2@example.com"},
     {"email": "test3@example.com"}
   ]
   ```
4. Execute the workflow
5. Use the returned batch ID with **Check Batch Status** to monitor progress
6. Once complete, use **Get Batch Result** to retrieve validation results

### Get Activity Data

1. Add the **ZeroBounce** node to your workflow
2. Select **Activity Data** operation
3. Enter the email address
4. Execute to get activity information (if available)

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [ZeroBounce API documentation](https://www.zerobounce.net/docs/)
- [ZeroBounce website](https://www.zerobounce.net/)

## Version History

- **0.1.0** - Initial release
  - Email validation
  - Batch validation support
  - Credits and API usage tracking
  - Activity data retrieval

## License

[MIT](LICENSE.md)

