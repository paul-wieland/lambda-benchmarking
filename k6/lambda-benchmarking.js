import http from "k6/http";
import { check, sleep } from "k6";

// ------------------------
// CONFIG
// ------------------------

export const options = {
  scenarios: {
    rust_lambda: {
      executor: "constant-vus",
      vus: 10,
      duration: "30s",
      exec: "benchmarkRust",
    },
    ts_lambda: {
      executor: "constant-vus",
      vus: 10,
      duration: "30s",
      exec: "benchmarkTS",
    },
  },
  thresholds: {
    "http_req_duration{lambda:rust}": ["p(95)<200"],
    "http_req_duration{lambda:ts}": ["p(95)<500"],
  },
};

// Your Lambda endpoints (Function URL or API Gateway)
const RUST_URL = __ENV.RUST_URL;
const TS_URL = __ENV.TS_URL;

// ----------- RUST BENCHMARK -----------
export function benchmarkRust() {
  const res = http.post(RUST_URL, JSON.stringify({}), {
    headers: { "Content-Type": "application/json" },
    tags: { lambda: "rust" },
  });

  check(res, { "status is 200 (rust)": (r) => r.status === 200 });
  sleep(0.2);
}

// ----------- TYPESCRIPT BENCHMARK -----------
export function benchmarkTS() {
  const res = http.post(TS_URL, JSON.stringify({}), {
    headers: { "Content-Type": "application/json" },
    tags: { lambda: "ts" },
  });

  check(res, { "status is 200 (ts)": (r) => r.status === 200 });
  sleep(0.2);
}
