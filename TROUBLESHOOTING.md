# Troubleshooting Guide

## Error: "User is not an owner"

This error occurs when trying to install community nodes via the n8n GUI. It means your user account doesn't have owner/admin permissions.

### Solution 1: Use Manual Installation (Recommended)

#### For Self-Hosted n8n:

```bash
# Navigate to your n8n custom nodes directory
cd ~/.n8n/custom

# If directory doesn't exist, create it
mkdir -p ~/.n8n/custom

# Install the package
npm install n8n-nodes-zerobounce

# Restart n8n
# If using systemd:
sudo systemctl restart n8n

# If running directly:
# Stop n8n (Ctrl+C) and restart it
n8n start
```

#### For Docker:

```bash
# Option A: Install via docker exec
docker exec -it <n8n-container-name> sh -c "cd /home/node/.n8n/custom && npm install n8n-nodes-zerobounce"
docker restart <n8n-container-name>

# Option B: Add to docker-compose.yml
# Add this to your environment section:
environment:
  - N8N_COMMUNITY_PACKAGES=n8n-nodes-zerobounce

# Then rebuild:
docker-compose up -d
```

#### For n8n Cloud:

Unfortunately, n8n Cloud requires owner permissions to install community nodes. You'll need to:
1. Contact your workspace owner to install it
2. Or upgrade your account to owner status

### Solution 2: Check User Permissions

#### In n8n Cloud:
1. Go to **Settings** → **Team**
2. Check your role - you need to be **Owner** or **Admin**
3. If you're not, ask the workspace owner to:
   - Install the package for you, OR
   - Upgrade your role to Owner/Admin

#### In Self-Hosted:
- Ensure you're logged in as the owner account
- If using multi-user setup, check user roles in settings

### Solution 3: Verify Installation

After manual installation, verify it worked:

1. Restart n8n completely
2. Go to your workflow editor
3. Click the "+" to add a node
4. Search for "ZeroBounce"
5. You should see the ZeroBounce node available

### Solution 4: Check n8n Version

Ensure you're running n8n v1.50.0 or higher:

```bash
# Check version
n8n --version

# Or in n8n UI: Settings → About
```

### Solution 5: Check Node.js Version

Ensure Node.js 18.17.0+ is installed:

```bash
node --version
```

Should show: `v18.17.0` or higher

---

## Other Common Issues

### Package Not Found

**Error**: `npm ERR! 404 Not Found - GET https://registry.npmjs.org/n8n-nodes-zerobounce`

**Solution**: 
- Verify package name: `n8n-nodes-zerobounce`
- Check npm registry: https://www.npmjs.com/package/n8n-nodes-zerobounce
- Clear npm cache: `npm cache clean --force`

### Node Not Appearing After Installation

**Solution**:
1. **Restart n8n completely** (not just refresh browser)
2. Clear browser cache
3. Check n8n logs for errors:
   ```bash
   # If using systemd
   journalctl -u n8n -f
   
   # If running directly
   # Check console output
   ```
4. Verify installation location:
   ```bash
   ls -la ~/.n8n/custom/node_modules/n8n-nodes-zerobounce
   ```

### Credentials Not Working

**Error**: "Invalid API key" or credential test fails

**Solution**:
1. Verify API key from: https://www.zerobounce.net/members/API
2. Make sure key is active (not disabled)
3. Check IP restrictions on API key
4. Test API key directly:
   ```bash
   curl "https://api.zerobounce.net/v2/getcredits?api_key=YOUR_API_KEY"
   ```

### Build Errors

**Error**: TypeScript compilation errors

**Solution**:
1. Ensure you installed from npm (not GitHub source)
2. The `dist/` folder should be pre-built
3. If building from source:
   ```bash
   npm install
   npm run build
   ```

---

## Getting Help

If none of these solutions work:

1. **Check n8n Logs**:
   ```bash
   # Self-hosted
   tail -f ~/.n8n/logs/n8n.log
   
   # Docker
   docker logs <n8n-container-name> -f
   ```

2. **n8n Community Forum**:
   https://community.n8n.io/

3. **GitHub Issues**:
   https://github.com/KalnuErelis/n8n-nodes-zerobounce/issues

4. **ZeroBounce Support**:
   https://www.zerobounce.net/support

---

## Installation Verification Checklist

After installation, verify:

- [ ] Package installed in correct directory
- [ ] n8n restarted completely
- [ ] ZeroBounce node appears in node list
- [ ] Can create ZeroBounce credentials
- [ ] Credential test passes
- [ ] Can add ZeroBounce node to workflow
- [ ] Node operations load correctly

If all checked ✅, installation is successful!

