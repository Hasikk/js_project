const  Redis=require('ioredis');

const redis=new Redis({
    port: process.env.DB_PORT,          // Redis port
    host: process.env.DB_HOST    // Redis host
});

redis.on('connect', () => {
    console.log('Connected to Redis');
});

redis.on('error', (err) => {
    console.error('Redis error:', err);
}); 

module.exports=redis;