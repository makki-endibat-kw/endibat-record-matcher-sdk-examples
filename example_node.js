const axios = require('axios');

const API_URL = 'https://endibat-record-matcher-api.p.rapidapi.com/v1/match-records';
const API_HOST = 'endibat-record-matcher-api.p.rapidapi.com';
const API_KEY = process.env.RAPIDAPI_KEY || 'YOUR_RAPIDAPI_KEY_HERE';

async function matchRecords() {
  const options = {
    method: 'POST',
    url: API_URL,
    headers: {
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': API_KEY,
      'X-RapidAPI-Host': API_HOST,
    },
    data: {
      source_records: [
        {
          id: 'src-001',
          name: 'Acme Global Technologies Ltd.',
          email: 'contact@acmeglobal.com',
          country: 'US',
        },
      ],
      target_records: [
        {
          id: 'tgt-101',
          name: 'Acme Global Technologies Inc',
          domain: 'acmeglobal.com',
          country: 'United States',
        },
      ],
      options: {
        match_threshold: 0.85,
        review_threshold: 0.65,
        max_candidates: 3,
      },
    },
  };

  try {
    const response = await axios.request(options);
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error calling ENDIBAT Record Matcher API:', error.response ? error.response.data : error.message);
  }
}

matchRecords();
