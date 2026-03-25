const { createClient } =require('redis');

const redis = createClient({
  url: 'redis://default:LtDIiyxED0SLwPvhi0CEngBlO8mTkovU@redis-18617.c279.us-central1-1.gce.redns.redis-cloud.com:18617'
});

redis.on('error', (err) => console.error(' Redis Error:', err));

(async () => {
  await redis.connect();
  console.log(' Redis connected');
})();

module.exports= {redis};
