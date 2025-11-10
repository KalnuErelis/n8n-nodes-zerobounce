# Installation Instructions

## Package Published Successfully! 🎉

The `n8n-nodes-zerobounce` package has been successfully published to npm and is ready to be installed in your n8n instance.

**npm Package:** https://www.npmjs.com/package/n8n-nodes-zerobounce

## How to Install in n8n

### Option 1: Via n8n GUI (Recommended)

1. Open your n8n instance
2. Go to **Settings** > **Community Nodes**
3. Click the **Install** button
4. Enter the package name: `n8n-nodes-zerobounce`
5. Click **Install**
6. Wait for the installation to complete
7. Restart n8n if necessary

### Option 2: Manual Installation

For self-hosted n8n instances:

```bash
# Navigate to your n8n custom nodes directory
cd ~/.n8n/custom

# Install the package
npm install n8n-nodes-zerobounce

# Restart n8n
n8n restart
```

### Option 3: Docker Installation

If you're running n8n in Docker, add this to your `docker-compose.yml`:

```yaml
environment:
  - N8N_COMMUNITY_PACKAGES=n8n-nodes-zerobounce
```

Or install via command line:

```bash
docker exec -it n8n npm install n8n-nodes-zerobounce
docker restart n8n
```

## Setting Up Credentials

1. In your n8n workflow, add the **ZeroBounce** node
2. Click on **Credentials** 
3. Click **Create New**
4. Select **ZeroBounce API**
5. Enter your ZeroBounce API key (get it from https://www.zerobounce.net)
6. Click **Save**
7. Test the credential - it will verify by checking your credit balance

## Available Operations

Once installed, you can use these operations:

- **Validate Email** - Validate single email addresses
- **Get Credits** - Check your remaining API credits
- **Get API Usage** - View usage statistics
- **Activity Data** - Get activity data for an email
- **Batch Validate** - Submit batches of emails
- **Check Batch Status** - Monitor batch validation progress
- **Get Batch Result** - Retrieve batch validation results
- **Delete Batch** - Remove batch files

## Next Steps

1. Create a GitHub repository at https://github.com/KalnuErelis/n8n-nodes-zerobounce
2. Push your code:
   ```bash
   cd /Users/jauniuskadunas/n8n-community-nodes/n8n-zerobounce
   git remote add origin https://github.com/KalnuErelis/n8n-nodes-zerobounce.git
   git branch -M main
   git push -u origin main
   ```

## Support

- ZeroBounce API Documentation: https://www.zerobounce.net/docs/
- n8n Community Nodes: https://docs.n8n.io/integrations/community-nodes/

## Version

Current version: **0.2.0**

### What's New in 0.2.0

- ✅ **AI Scoring** - Single email and bulk file operations
- ✅ **Email Finder** - Find emails from names and domains
- ✅ **Domain Search** - Search all emails for a domain
- ✅ **Enhanced Bulk Operations** - CSV file upload with webhook notifications
- ✅ **Resource-Based Structure** - Better organized operations
- ✅ **Improved Error Handling** - More robust validation and error messages

