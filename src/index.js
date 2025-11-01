import express from 'express';
import { testConnection } from './db.js';
import fetchResponse from '../test1.js';
import { processApiResponse } from './buddie_scrape.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database connection
testConnection();

app.get('/', async (req, res) => {
  try {
    // Send a simple response while processing happens in the background
    res.json({ message: 'Data received and processing started' });
    
    // Process the data in the background with pagination
    const processWithPagination = async () => {
      let pageNo = 1;
      
      while (true) {
        console.log(`Fetching page ${pageNo}...`);
        const data = await fetchResponse(pageNo);
        
        // Check if data exists and has content
        if (!data) {
          console.log(`No data found at page ${pageNo}, stopping pagination.`);
          break;
        }
        
        // Check for empty array responses
        if (Array.isArray(data) && data.length  <= 12) {
          console.log(`Empty array response at page ${pageNo}, stopping pagination.`);
          break;
        }
        
        // Check for object responses that might contain arrays (like products)
        if (typeof data === 'object' && data !== null) {
          // Look for common array properties that might contain the data
          const dataArray = data.products || data.data || data.items || data.results || Object.values(data).find(value => Array.isArray(value));
          
          if (dataArray && Array.isArray(dataArray) && dataArray.length === 0) {
            console.log(`Empty data array found in response at page ${pageNo}, stopping pagination.`);
            break;
          }
        }
        
        // Process the data for this page
        await processApiResponse(data).catch(err => {
          console.error(`Error processing page ${pageNo}:`, err);
        });
        
        pageNo++;
        
        // Optional: Add a small delay between requests to be respectful to the API
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      console.log(`Pagination completed. Processed ${pageNo - 1} pages.`);
    };
    
    processWithPagination().catch(err => {
      console.error('Error in pagination processing:', err);
    });
    
  } catch (error) {
    console.error('Error in GET route:', error);
    res.status(500).json({
      error: 'Failed to fetch data',
      message: error.message
    });
  }
});



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});