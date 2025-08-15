const { Worker } = require('worker_threads');

function runWorker(number) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./worker.js', { workerData: number });

    // Listen for a message from worker
    worker.on('message', (result) => {
      resolve(result);
    });

    // Handle errors
    worker.on('error', reject);

    // Handle worker exit
    worker.on('exit', (code) => {
      if (code !== 0)
        reject(new Error(`Worker stopped with exit code ${code}`));
    });
  });
}

// Test
console.log("Main thread started...");

runWorker(40).then(result => {
  console.log(`Fibonacci result: ${result}`);
});

console.log("Main thread is still responsive!");
