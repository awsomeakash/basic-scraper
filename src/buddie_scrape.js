import { JSONPath } from 'jsonpath-plus';
import { prisma } from './db.js'; // Import your prisma client

/**
 * Example of how to extract data using JSONPath and prepare it for database storage
 * This function shows various ways to extract data using JSONPath
 */

// Example function to extract and process data from API response
const extractAndProcessData = (apiResponse) => {
  // If your API response has an array of items at the root level
  // Example: apiResponse = [{"id": 1, "name": "Product1", "price": 20}, {"id": 2, "name": "Product2", "price": 30}]
  if (Array.isArray(apiResponse)) {
    const products = apiResponse;
    return extractProductData(products);
  }
  
  // If your API response has items in a specific property
  // Example: apiResponse = { "products": [...], "meta": {...} }
  const products = JSONPath({path: '$.products[*]', json: apiResponse});
  if (products.length > 0) {
    return extractProductData(products);
  }
  
  // For other structures, you may need different paths
  // Example: if items are nested inside 'data' property
  const dataItems = JSONPath({path: '$.data[*]', json: apiResponse});
  if (dataItems.length > 0) {
    return extractProductData(dataItems);
  }
  
  return [];
};

// Function to extract specific fields from each product using JSONPath
const extractProductData = (products) => {
  return products.map(product => {
    // Example of extracting fields using JSONPath
    // Adjust these paths based on the actual structure of your API response
    return {
      // Extract using JSONPath - adjust these paths based on your actual data structure
       sourceId:  `hibcann.com:${JSONPath({path: '$.id', json: product})[0]}`,
      url: `https://www.hivecann.ca/menus/abbotsford-menu#/product/${JSONPath({path: '$.id', json: product})[0]}`,
            title: JSONPath({path: '$.name', json: product})[0] ,
            category:  JSONPath({path: '$.type', json: product})[0],
            price: parseFloat(JSONPath({path: '$.options[0].price', json: product})[0]) || null,
            location: '1900 North Parallel Rd, Abbotsford, BC V3G 2C6',
            status: JSONPath({path: '$.options[0].is_in_stock', json: product})[0] ? 'available' : 'sold',
            type: JSONPath({path: '$.strain_type', json: product})[0] ,
            discounts:  parseFloat(JSONPath({path: '$.options[0].discounted_price', json: product})[0]) || null,
            variant:  JSONPath({path: '$.options[0].display_title', json: product})[0] ,
            stock:  null,
            variantType: null,
            listedPrice:  null,
            sku: JSONPath({path: '$.options[0].upc', json: product})[0] || '',
            tac: parseInt(JSONPath({path: '$.tac', json: product})[0]) || null,
            thc: parseInt(JSONPath({path: '$.options[0].thc', json: product})[0]) || null,
            cbd: parseInt(JSONPath({path: '$.options[0].show_cbd', json: product})[0]) || null,
    };
  });
};

// Helper function to generate a sourceId if not found in the response
const generateSourceId = (product) => {
  // Generate a unique identifier based on available fields in the product
  const url =  `https://www.hivecann.ca/menus/abbotsford-menu#/product/${JSONPath({path: '$.id', json: product})[0]}`;
  const name = JSONPath({path: '$.name', json: product})[0]

  if (url) {
    return `${encodeURIComponent(url)}`;
  } else if (name) {
    return `${encodeURIComponent(name)}`;
  } else {
    return `product_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
};

// Function to save extracted data to the database
const saveToDatabase = async (extractedData) => {
  for (const item of extractedData) {
    try {
      // Create or update the listing in the database
      const createdListing = await prisma.listing.upsert({
        where: { sourceId: item.sourceId },
        update: item,
        create: item,
      });
      
      console.log(`Successfully saved/updated listing: ${createdListing.title}`);
    } catch (error) {
      console.error(`Error saving listing with sourceId ${item.sourceId}:`, error.message);
    }
  }
};

// Main function to process the API response
const processApiResponse = async (apiResponse) => {
  try {
    // Extract data from the API response using JSONPath
    const extractedData = extractAndProcessData(apiResponse);
    
    console.log(`Extracted ${extractedData.length} items from the API response`);
    
    // Save to database
    await saveToDatabase(extractedData);
    
    return extractedData;
  } catch (error) {
    console.error('Error processing API response:', error.message);
    throw error;
  }
};

// Export the main function and helper functions
export {
  extractAndProcessData,
  extractProductData,
  processApiResponse,
  saveToDatabase
};

// Example usage:
/*
const exampleResponse = [
  {
    "id": "12345",
    "name": "Example Product",
    "price": 29.99,
    "category": "cannabis",
    "available": true,
    "location": "Toronto",
    "thc": 15,
    "cbd": 2.5
  }
];

// This would be how to use the functions:
processApiResponse(exampleResponse)
  .then(result => console.log('Processing complete', result))
  .catch(error => console.error('Error:', error));
*/