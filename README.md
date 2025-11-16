# Lambda Benchmarking

# Run Benchmark Script

- Go to `/k6` and follow the steps in the [`README.md`](./k6/README.md)

# Benchmark Summary

| Metric                  | Rust Lambda     | TypeScript Lambda |
|-------------------------|----------------|-----------------|
| Avg latency             | 26.47 ms       | 27.43 ms        |
| p95 latency             | 35.61 ms       | 35.7 ms         |
| Max latency             | 67.83 ms       | 114.03 ms       |
| Success rate            | 99%            | 99%             |
| Throughput per Lambda   | ~43 req/s      | ~43 req/s       |
| Observations            | Consistent     | Slightly spikier|

**Insights:**

- **Rust** is a bit faster and has less variance → good for low-latency workloads.  
- **TypeScript** performs very well too, only a few high-latency outliers.

