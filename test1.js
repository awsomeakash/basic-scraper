import axios from 'axios';
import { HttpsProxyAgent } from 'https-proxy-agent';

const proxyUrl = 'http://nvmccync:wj7yiesyzsp8@142.111.48.253:7030';
const agent = new HttpsProxyAgent(proxyUrl);

const url = 'https://app.buddi.io/ropis/menu';

const params = {
  page: 1,
  onSale: false,
  soldOut: false,
  random_seed: 5405307718637,
  guest_id: 1045351663139
};

const headers = {
  'accept': 'application/json, text/plain, */*',
  'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
  'authorization': 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI5NSIsImp0aSI6IjFkMDEyMzY4NjdhMTVmNzNkMzcwMDMxZGU0NDIyZWRiMTA1Mjk4OWY4MzAxOTZlOTIwYTZhYTQzMmU4OTE1NTM2YzEyYzgxZjFjOTM5NTBlIiwiaWF0IjoxNzYxMzE0ODQxLjIzNTcwMSwibmJmIjoxNzYxMzE0ODQxLjIzNTcwMywiZXhwIjoxNzYxNTc0MDQxLjIyMzExMiwic3ViIjoiNzM5OCIsInNjb3BlcyI6W119.FYoa2CCe5SgOneavhV2TB3xWCpbEawfNv5OY5021-3bihlyHf5yzuIE2GOQXeMZVCGqaWdRuv4EpLSVsTCgERfKlW9U1TihMMi2xnweu9tMFizRV21N6bsIn4QFqc3wkCP1vheaWoTA1FSDCTnVC73ltBA4m1XX5uZWvYi_8lea_B9nyRS3ZzB3Yhjk2uNjoI1FOtO_tOEnuHqhK_Qx_tldd1x0ZvY2LQQIY0ga5IKGWV3PhZDup4T31yneNK2k7RZmY-n5K8pAGxI2p0yyImWzFI9XQLVKLIqbaddPJQwiXDX6dXH0fatB2mXY64gLE5DneNIKMqFRSVgbyoVeJg3HjMGO8J-b0PcGvsy-a08p1iuJgicQVk8Xgb7q-faw2nDglGlcKyXMvojlSs_h8q3WKn44WcDU3R4Hq0uKpYb7B4_VdZ0meeLF2EI8yLLIeTH71yzSRnFJkgousW5r5cj99m1bcSwffdwIPm4pBVydJWnhdTavixRMJb8jDtcgRkm1IPii2ZwL55WGX6a97_hU12AUljALFOIYq7U3nAzS0gNaimG13bTM6vLgwIM3dECOfXByKbIKHFql9VqRdNROkFBGGChqrLvw9Weu1-D50NackBPIB5VaGHM022sVGVyVETS3bWNX41Cdhn7EIm-vCWNCvBrgbfo5pJBCHS_4',
  'authorization-domain': 'https://www.hivecann.ca',
  'authorization-id': '7398',
  'origin': 'https://www.hivecann.ca',
  'priority': 'u=1, i',
  'referer': 'https://www.hivecann.ca/',
  'sec-ch-ua': '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
  'sec-ch-ua-mobile': '?0',
  'sec-ch-ua-platform': '"Windows"',
  'sec-fetch-dest': 'empty',
  'sec-fetch-mode': 'cors',
  'sec-fetch-site': 'cross-site',
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
  'utc-mins-offset': '330'
};

// Create a function that fetches the data
const fetchResponse = async (pageNo = 1) => {
  try {
    // Update the page parameter with the provided page number
    const requestParams = {
      ...params,
      page: pageNo
    };
    
    const response = await axios.get(url, {
      params: requestParams,
      headers: headers,
      httpsAgent: agent,
      httpAgent: agent
    });
    
    
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
    
    return null;
  }
};

export default fetchResponse;