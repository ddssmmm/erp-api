# GOOGLE CLOUD RUN DEPLOYMENT
## NO TERMINAL NEEDED - Just Clicks!

**Cost: FREE! ✅**
**Time: 20-30 minutes**
**Difficulty: VERY EASY (just clicks)**

---

## YOU DON'T NEED TERMINAL!

Everything can be done through:
- Google Cloud Console (website)
- Google Drive
- Your browser

No command line needed! ✅

---

## STEP 1: Prepare Your Files

**Create a folder on your computer:**
- Windows: `C:\Users\YourName\erp-api`
- Mac: `/Users/YourName/erp-api`

**Put these 2 files in the folder:**
- `phase1_backend_server.js` (I already updated it)
- `package.json`

**Download them from outputs folder**

---

## STEP 2: Create a Dockerfile

**You need ONE more file: Dockerfile**

This tells Google Cloud how to run your code.

**Create a new file:**
- Right-click in folder
- "New" → "Text Document"
- Name it: `Dockerfile` (no .txt extension!)

**Copy this into it:**

```dockerfile
# Use Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy files
COPY package*.json ./
COPY phase1_backend_server.js ./

# Install dependencies
RUN npm install

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
```

**Save the file** (File → Save)

---

## STEP 3: Create .gitignore File

**Create another new text file:**
- Name: `.gitignore` (starts with a dot!)

**Copy this into it:**

```
node_modules/
*.log
.env
```

**Save it**

---

## STEP 4: Now You Have 4 Files

In your `erp-api` folder, you should have:
```
erp-api/
├── phase1_backend_server.js
├── package.json
├── Dockerfile
└── .gitignore
```

✅ **Perfect! Now we deploy!**

---

## STEP 5: Upload to Google Cloud Source

**Go to:** https://console.cloud.google.com/

**Make sure your project is selected:**
- Top left should say: `test-notification-448508`

**Click the menu icon (≡)** on top left

**Find and click:** "Cloud Source Repositories"

**You'll see:**
```
[Create Repository]
```

**Click it**

---

## STEP 6: Create Repository

**Fill the form:**

**Repository name:**
```
erp-api
```

**Create in this project:** 
(should be pre-selected)

**Click:**
```
[CREATE]
```

**Wait 30 seconds...**

---

## STEP 7: Manual File Upload

**After repository is created, you'll see:**
```
How to push code?
```

**Don't do that - we'll use the web upload instead**

**Click the FILES tab** (should be at top)

**You'll see a file browser**

**Click:**
```
[UPLOAD FILE]
```

---

## STEP 8: Upload Your Files

**One by one, upload:**

1. **Upload phase1_backend_server.js**
   - Click [UPLOAD FILE]
   - Select: `phase1_backend_server.js`
   - It uploads

2. **Upload package.json**
   - Click [UPLOAD FILE]
   - Select: `package.json`
   - It uploads

3. **Upload Dockerfile**
   - Click [UPLOAD FILE]
   - Select: `Dockerfile`
   - It uploads

4. **Upload .gitignore**
   - Click [UPLOAD FILE]
   - Select: `.gitignore`
   - It uploads

**After each upload, you'll see:**
```
✅ File uploaded
```

---

## STEP 9: Enable Cloud Run API

**In Google Cloud Console, click menu (≡)**

**Search for:**
```
Cloud Run
```

**Click on "Cloud Run"**

**You'll see:**
```
[ENABLE]
```

**Click it** (wait 30 seconds)

---

## STEP 10: Create Cloud Run Service

**You should still be on Cloud Run page**

**Click:**
```
[CREATE SERVICE]
```

---

## STEP 11: Configure Service

**A form appears. Fill it:**

### **Service name:**
```
erp-api-phase1
```

### **Region:**
```
us-central1
```
(Just use the default)

### **Allow unauthenticated invocations:**
```
☑ Check this box
```

(Important! So your forms can call the API)

### **Container image:**
Look for this option:
```
◉ Deploy one-off container image
```

**Click it**

**In the container URL field, type:**
```
gcr.io/test-notification-448508/erp-api:latest
```

---

## STEP 12: Set Up Cloud Build

**Before you click Deploy, we need to build the image**

**Click:**
```
Cloud Build (Build setting)
```

**You'll see options:**

**Choose:**
```
◉ Build from source
```

**Select your Cloud Source Repository:**
```
erp-api
```

**Branch:**
```
main
```

---

## STEP 13: Click DEPLOY

**Now click:**
```
[DEPLOY]
```

**Wait 3-5 minutes while it builds and deploys...**

You'll see:
```
Building...
Deploying...
```

Finally:
```
✅ Service deployed successfully
```

---

## STEP 14: Get Your API URL

**After deployment, you'll see:**
```
Service details for: erp-api-phase1

Service URL: https://erp-api-phase1-abc123.run.app
```

**Copy that URL!**

Example:
```
https://erp-api-phase1-abc123.run.app
```

---

## STEP 15: Test Your API

**Open a new browser tab**

**Visit:**
```
https://erp-api-phase1-abc123.run.app/api/status
```

(Replace `abc123` with your actual URL)

**You should see:**
```json
{
  "status": "ok",
  "message": "ERP API is running",
  "timestamp": "2026-05-14T16:30:00.000Z"
}
```

✅ **Your API is LIVE!**

---

## STEP 16: Update Your Forms

**Now update both forms to use the real API**

### **For Order Form:**

**In your Order Form HTML, find:**
```javascript
async function simulateApiCall(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true });
        }, 1500);
    });
}
```

**Replace with:**
```javascript
async function simulateApiCall(data) {
    try {
        const response = await fetch('https://erp-api-phase1-abc123.run.app/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        return {
            success: false,
            message: 'Error: ' + error.message
        };
    }
}
```

**Replace:**
```
https://erp-api-phase1-abc123.run.app
```

With YOUR actual Cloud Run URL!

### **For Expense Form:**

**Same change but use `/api/expenses`:**
```javascript
fetch('https://erp-api-phase1-abc123.run.app/api/expenses', {
```

---

## STEP 17: Re-Embed Forms on Google Site

1. Go to your Google Site "ERP Testing" page
2. Delete the old Order Form
3. Click **+ Insert** → **HTML**
4. Paste the **UPDATED** Order Form code
5. Click **Save**
6. Repeat for Expense Form

---

## STEP 18: TEST THE SYNC!

1. Go to your Google Site
2. Fill **Order Form:**
   - Customer: Acme Inc
   - Date: (auto)
   - Due Date: (auto)
   - Notes: Testing Phase 1!
3. Click **[Submit Order]**
4. See: ✅ **Order created: ORD-2026-XXXX**
5. Open your Google Sheet
6. Check **Orders** sheet
7. **Look for new row at bottom!** ✅

If you see it → **PHASE 1 WORKS!** 🎉

---

## TROUBLESHOOTING

### **"Container failed to deploy"**
- Check all 4 files are uploaded (js, json, Dockerfile, gitignore)
- Check file names are EXACT
- Try deploying again

### **"API not responding"**
- Wait a few more minutes (first startup takes time)
- Check URL is correct
- Refresh the page

### **"Form shows error"**
- Check API URL in form code (no typos)
- Check URL ends with `/api/orders` or `/api/expenses`
- Try the /api/status URL first

### **"No data in sheet"**
- Check you're looking at right sheet
- Check form shows success message
- Check sheet is still shared with service account

---

## COST VERIFICATION

**Cloud Run free tier:**
- ✅ 2 million requests/month: FREE
- ✅ 360,000 GB-seconds/month: FREE
- ✅ You won't use 1% of this

**Your cost: $0/month**

---

## CHECKLIST

- [ ] Created folder with 4 files
- [ ] Created Cloud Source Repository
- [ ] Uploaded all 4 files
- [ ] Enabled Cloud Run API
- [ ] Created Cloud Run Service
- [ ] Deployment successful (✅ Service deployed)
- [ ] Got API URL
- [ ] Tested /api/status (returns OK)
- [ ] Updated Order Form code
- [ ] Updated Expense Form code
- [ ] Re-embedded on Google Site
- [ ] Order Form syncing (data in sheet) ✅
- [ ] Expense Form syncing (data in sheet) ✅

---

## MESSAGE ME WHEN DONE

Tell me:
```
✅ Cloud Run deployed!
✅ API URL: https://erp-api-phase1-xxx.run.app
✅ /api/status works!
✅ Order form syncing - data in sheet!
✅ Expense form syncing - data in sheet!
✅ Both working!
```

Then we'll add formulas and complete Phase 1! 🚀

---

## YOU'VE GOT THIS! 💪

No terminal needed - just clicks!

Let me know if you get stuck on any step!
