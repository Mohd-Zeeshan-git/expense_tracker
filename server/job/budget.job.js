import cron from 'node-cron'

// Node-cron schedules background jobs without blocking main thread
cron.schedule('0 0 * * *', async () => {
  // Check users budget vs spending
})
