import guest from './guest.js';

export const options = {
  scenarios: {
    guests: {
      executor: 'constant-arrival-rate',
      rate: Number(__ENV.RATE),        // so many new guests ...
      timeUnit: '1s',                  // ... in each second
      duration: '30s',
      preAllocatedVUs: 500,            // guests that k6 keeps ready
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<1000'], // milliseconds
    http_req_failed: ['rate<0.01'],    // 0.01 is one percent
  },
};

export default guest;
