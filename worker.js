const { workerData, parentPort } = require('worker_threads');

// CPU-heavy Fibonacci calculation
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(workerData);

// Send result back to main thread
parentPort.postMessage(result);
