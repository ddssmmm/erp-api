/**
 * PHASE 1 BACKEND API
 * Connect Google Site Forms to Google Sheets
 * 
 * This server:
 * 1. Receives form data from your website
 * 2. Validates it
 * 3. Saves to Google Sheet via API
 * 4. Returns confirmation
 */

const express = require('express');
const { google } = require('googleapis');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ============================================
// CONFIGURATION - UPDATE THESE VALUES
// ============================================

const CONFIG = {
  // Your Google Sheet ID (from the URL)
  SHEET_ID: '1jKpcq4NGf_yY7FDf_TQEiFp1-Qg1IS1-5dTmGjwRIGM',
  
  // Your Google Cloud Project ID
  PROJECT_ID: 'test-notification-448508',
  
  // Your service account email
  SERVICE_ACCOUNT_EMAIL: 'erp-test-system@test-notification-448508.iam.gserviceaccount.com',
  
  // Your private key (from JSON file)
  PRIVATE_KEY: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDivvYM4GSW8lMl\npXo7oYhizJ86tXu7zyf+GUqwHU3QnI6wc/f8alM77PnpZzonNNvUWuVR/DClrS8o\nOPE1xz0rOrP25y6iVn98gPeOtqlNwDXr272BcpLWcWb3sGBjmmgpEA1z+r4FqS1W\ngCKwQEcHaC4QM6X4t5e1iVs9HbsjTDQNXfcZIzDsamAG4lOWqvDlX5NJprLZfLqy\n8/+mVr40FV+ArLrVrxflfFAKCy0HEhmnN+h8fIXBv/2Wv7HFg1tyZNHpu5FCpr4L\nm5DenIsG5b2JBsi2OkSB7D61oCqn+iyMzVZ0EpV08xTHeiAIOlyQooI39C7rxVP7\n3uKmhja/AgMBAAECggEAHYR1fHSjs6DFITP7BxM+sXnoyphAjNDpaGM7fVS7Qgp3\natIV+NaQkk8Fs5Q8FkmDyo+wpa0aWh8C8g4DnJgcxulj7yLmR7zR6M/TKlFuFdCN\nVHBtKZJUOjVWDa14xs6de6b60VvVa+A7pjSVD3O2q2itAm/uzcN8rOW+KmUZ7Pyq\nT95WkhekGOwlGeRFFXMjkJu/OV3UYOpEB6CW5i2eKsSfH/R2uQSQOGynO4bm9Tnx\n4Y0g/tTe352b6n20JpSsG++CfOyw3fMu23k3CYxr8nUqWVme2DecMcBSx8yeUGiK\n0K7/ZJkBrg56FRUVYh2V4Znj75e5MbMA5Ojy1S1ieQKBgQD5brM07TspWpEHrKSL\nxyn2CN2TXyohvrn5F1xBQHH34FaH2xdNoKHrh6NQ+HisQv0XIZkkiSpqVseppBqH\nT8Mx29k/JoVb/svGggxzrgIbR39ABqNrVRvFkI0MByQiZGx4ldrAnyb4XQqEFeX2\nd8MD17Cgrj7j3uqaeUT8Bu9w1wKBgQDot1fDMZ3CByMOJT0i1/GnWJM6eFr/S73x\nIE7Ea9lzsVtfzHwBfBFxK/c5IC5ulAPAv3jpMI2LMTkgOo1STMwRvqUvo2JxnmnN\nrHRRZKaTAkQvBumblm1LotCAWX6Iz4m0locKNXgYcrAxpX8GGxEhNHVO4cW2jPYD\nQOv56exkWQKBgAdeTczydRzzn/UqFHJMn+C0wlboKMZ2a+f/2KnUzYkVB3lb74RL\ninz6tMhfjrEICZH1XCDILIiXp65LOr1kjc+bPv+uk6H0FPD4RoXkTgugQRITICC7\nkuZzLrd8PoUFkm69fojSKsSLexQL0Y9GWmxyorUccJ8qpqOJkZAgZFJhAoGBALr2\ncX/UYNX9PeCjclaH/xFfTAlxoEny5ArQ1fdgXjdgifSRKB9ZOfoeRGSUwjj8mXdF\nXTKbW1w0k5yc7eTs5hZrf/Kh5Pk7N+2RW3H41wrMi1Lszsm9NNnLWI+FVu87LXr0\nZFGDW5Torz1zpHWXUU/IAWb6ZAmhfhRnGC6UDOMhAoGAOttuRPBsEQq7CsR4VeAt\nnrZOM6wlTjjC18T1fw2mH7QWFw0m5z0ATwtlb0X4a3WYyJJs6dSu0xdqsbbAlU8k\ng14DFUifiNG3eMIlvhJie6r+Rs/2epBD/aaKYWLoImobuIIEVJFPsplbIW6GkNVj\nct0LI+PV+6X0RjhyPUuSkfM=\n-----END PRIVATE KEY-----\n',
  
  // Port to run on
  PORT: 3000
};

// ============================================
// GOOGLE SHEETS SETUP
// ============================================

const auth = new google.auth.GoogleAuth({
  credentials: {
    type: 'service_account',
    project_id: 'test-notification-448508',
    private_key_id: '83e2e85ed97d9d0314a9e4706f3a9e05935a181f',
    private_key: CONFIG.PRIVATE_KEY,
    client_email: 'erp-test-system@test-notification-448508.iam.gserviceaccount.com',
    client_id: '116948002057187067027',
    auth_uri: 'https://accounts.google.com/o/oauth2/auth',
    token_uri: 'https://oauth2.googleapis.com/token',
    auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs'
  },
  scopes: ['https://www.googleapis.com/auth/spreadsheets']
});

const sheets = google.sheets({ version: 'v4', auth });

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Append row to Google Sheet
 */
async function appendToSheet(sheetName, values) {
  try {
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: CONFIG.SHEET_ID,
      range: `${sheetName}!A:Z`,
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: [values]
      }
    });
    
    return {
      success: true,
      message: 'Data saved successfully',
      updatedRows: response.data.updates.updatedRows
    };
  } catch (error) {
    console.error('Google Sheets Error:', error);
    return {
      success: false,
      message: 'Failed to save data: ' + error.message
    };
  }
}

/**
 * Validate order data
 */
function validateOrder(data) {
  const errors = [];
  
  if (!data.customer_id) errors.push('Customer ID is required');
  if (!data.customer_name) errors.push('Customer name is required');
  if (!data.order_date) errors.push('Order date is required');
  if (!data.due_date) errors.push('Due date is required');
  
  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Validate expense data
 */
function validateExpense(data) {
  const errors = [];
  
  if (!data.employee_name) errors.push('Employee name is required');
  if (!data.date) errors.push('Date is required');
  if (!data.category) errors.push('Category is required');
  if (!data.amount || data.amount <= 0) errors.push('Amount must be greater than 0');
  
  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Generate unique ID
 */
function generateId(prefix) {
  const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  const date = new Date();
  const year = date.getFullYear();
  return `${prefix}-${year}-${randomNum}`;
}

// ============================================
// API ENDPOINTS
// ============================================

/**
 * Health check
 */
app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    message: 'ERP API is running',
    timestamp: new Date().toISOString()
  });
});

/**
 * Create Order
 */
app.post('/api/orders', async (req, res) => {
  try {
    const data = req.body;
    
    // Validate
    const validation = validateOrder(data);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }
    
    // Generate order ID
    const orderId = generateId('ORD');
    
    // Prepare row for Google Sheet
    const row = [
      orderId,
      data.customer_id || '',
      data.customer_name || '',
      data.order_date || '',
      data.due_date || '',
      data.subtotal || 0,
      data.tax_amount || 0,
      data.total_amount || 0,
      data.status || 'Pending',
      data.notes || ''
    ];
    
    // Save to Google Sheet
    const result = await appendToSheet('Orders', row);
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Order created successfully',
        order_id: orderId,
        timestamp: new Date().toISOString()
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.message
      });
    }
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error: ' + error.message
    });
  }
});

/**
 * Create Expense
 */
app.post('/api/expenses', async (req, res) => {
  try {
    const data = req.body;
    
    // Validate
    const validation = validateExpense(data);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }
    
    // Generate expense ID
    const expenseId = generateId('EXP');
    
    // Prepare row for Google Sheet
    const row = [
      expenseId,
      data.date || '',
      data.employee_name || '',
      data.category || '',
      data.amount || 0,
      data.description || '',
      data.status || 'Submitted'
    ];
    
    // Save to Google Sheet
    const result = await appendToSheet('Expenses', row);
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Expense recorded successfully',
        expense_id: expenseId,
        timestamp: new Date().toISOString()
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.message
      });
    }
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error: ' + error.message
    });
  }
});

/**
 * Error handler
 */
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// ============================================
// START SERVER
// ============================================

app.listen(CONFIG.PORT, () => {
  console.log(`🚀 ERP API Server running on port ${CONFIG.PORT}`);
  console.log(`📊 Google Sheet ID: ${CONFIG.SHEET_ID}`);
  console.log(`✅ Ready to receive form submissions`);
});

module.exports = app;
