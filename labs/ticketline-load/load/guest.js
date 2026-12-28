import http from 'k6/http';
import exec from 'k6/execution';

// one guest: change one ticket, from the park to the hall
export default function () {
  const number = exec.scenario.iterationInTest % 20000 + 1;
  http.post('http://shop:8000/swap', String(number));
}
