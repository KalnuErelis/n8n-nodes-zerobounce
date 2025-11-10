# 🚀 Quick Start Guide

## Installation

### In n8n (Recommended)
```
Settings > Community Nodes > Install > n8n-nodes-zerobounce
```

### Via npm
```bash
npm install n8n-nodes-zerobounce
```

## Get Your API Key

1. Go to: https://www.zerobounce.net/members/API
2. Click "Create a new API Key"
3. Name it (e.g., "n8n integration")
4. Copy the key

## Set Up Credentials in n8n

1. Add **ZeroBounce** node to workflow
2. Click **Credentials** dropdown
3. Click **Create New**
4. Select **ZeroBounce API**
5. Paste your API key
6. Click **Save**
7. Test credentials (automatic credit check)

## Basic Operations

### Validate a Single Email
```
Resource: Validation
Operation: Validate Email
Email: user@example.com
IP Address: (optional)
```

### Check Your Credits
```
Resource: Account
Operation: Get Credits Balance
```

### Find an Email
```
Resource: Email Finder
Operation: Find Email
Domain: google.com
First Name: John
Last Name: Doe
```

### Validate Multiple Emails (JSON)
```
Resource: Validation
Operation: Validate Batch
Emails: [
  {"email": "test1@example.com"},
  {"email": "test2@example.com"}
]
```

### Bulk Validate via CSV File
```
Resource: Validation
Operation: Send File
CSV Data: (paste CSV content)
Has Header Row: Yes/No
Email Column: 1 (or column number)
Return URL: (optional webhook URL)
```

### Score an Email (AI)
```
Resource: AI Scoring
Operation: Score Email
Email: user@example.com
IP Address: (optional)
```

### Search a Domain
```
Resource: Domain Search
Operation: Search Domain
Domain: example.com
```

### Get Activity Data
```
Resource: Activity Data
Operation: Get Activity Data
Email: user@example.com
```

## Bulk Operations Workflow

### Step 1: Send File
```
Resource: Validation/Scoring/Email Finder/Domain Search
Operation: Send File
CSV Data: your_data.csv
Return URL: (webhook URL from Wait node)
```

### Step 2: Get File ID
The response will include a `file_id` - use this for next steps

### Step 3: Check Status
```
Operation: Check File Status
File ID: (from previous step)
```

### Step 4: Get Results
Once status shows "complete":
```
Operation: Get File Results
File ID: (from send file step)
```

### Step 5: Clean Up
```
Operation: Delete File
File ID: (from send file step)
```

## CSV File Format

### For Validation/Scoring:
```
email,name,domain
user1@example.com,John Doe,example.com
user2@example.com,Jane Smith,test.com
```

### For Email Finder:
```
first_name,last_name,domain
John,Doe,google.com
Jane,Smith,microsoft.com
```

### For Domain Search:
```
domain
google.com
microsoft.com
```

## Common Use Cases

### Email List Cleaning
1. Use **Validation** > **Send File**
2. Upload CSV with email column
3. Monitor with **Check File Status**
4. Download results with **Get File Results**
5. Filter invalid emails from results

### Lead Generation
1. Use **Email Finder** > **Send File**
2. Upload CSV with names and domains
3. Get potential email addresses
4. Validate results with **Validation**

### Domain Research
1. Use **Domain Search** > **Send File**
2. Upload CSV with domain list
3. Get all associated emails
4. Score results with **AI Scoring**

### Quality Scoring
1. Use **AI Scoring** > **Score Email**
2. Get deliverability score
3. Use score to filter leads

## Troubleshooting

### "Invalid API Key"
- Check your API key is correct
- Make sure it's from: https://www.zerobounce.net/members/API
- Verify credentials are saved

### "File not found" (Bulk operations)
- Use the exact `file_id` from the send file response
- File IDs are case-sensitive
- File may have been deleted

### "No credits"
- You're out of ZeroBounce credits
- Check your account at https://www.zerobounce.net/members/credits
- Purchase more credits

### CSV upload failing
- Ensure CSV is properly formatted
- Check column headers match documentation
- Verify file doesn't have special characters in header

## Tips & Tricks

1. **Use Wait nodes for async operations**
   - Send file with webhook return URL
   - Wait for webhook to fire
   - Auto-resume workflow when complete

2. **Batch multiple emails efficiently**
   - Use **Validate Batch** for small batches (instant)
   - Use **Send File** for large batches (async)

3. **Combine operations**
   - Validate then score high-value emails
   - Find emails then validate them
   - Search domain then score results

4. **Monitor API usage**
   - Use **Account** > **Get API Usage** periodically
   - Track consumption vs. credits balance

## API Limits

| Operation | Limit |
|-----------|-------|
| Validate Email | 1 per request |
| Validate Batch | Up to 100 per request |
| Bulk File Size | 10,000+ per file |
| Concurrent Files | Multiple allowed |
| Rate Limit | Based on plan |

## Resources

- 📖 Full Docs: See `README.md`
- 🔧 Installation: See `INSTALLATION.md`
- 🔍 Comparison: See `COMPARISON.md`
- 📝 API Docs: https://www.zerobounce.net/docs/
- 🌐 n8n Docs: https://docs.n8n.io/

## Getting Help

- Check `README.md` for detailed documentation
- See `INSTALLATION.md` for setup issues
- Visit: https://community.n8n.io/
- ZeroBounce Support: https://www.zerobounce.net/

---

**Ready to validate! ✅**

