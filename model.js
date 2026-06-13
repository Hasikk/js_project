const redis=require('./redis_config');

class Model {
    static async insert(data) {
        try {
            await redis.del('ribbon');
            await redis.hset('ribbon', data);
            // return redis.hgetall('ribbon');
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static async sell(data) {
        try {
            const ribbon=await redis.hgetall('ribbon');
            let data_length=Number(data.length);
            let ribbon_length=Number(ribbon.length);
            let ribbon_price=Number(ribbon.price);
            let ribbon_total=Number(ribbon.total);
            if (data_length>ribbon_length) {
                return({
  success: false,
  error: "Not enough length"
})
            }else{
                ribbon_length-=data_length;
                ribbon_total+=data_length*ribbon_price;
                ribbon.length=ribbon_length;
                ribbon.total=ribbon_total;
                await redis.hset('ribbon', ribbon);
                return ({
  success: true,
  message: `Sold ${data_length} for ${data_length*ribbon_price} dollars. Remaining length: ${ribbon.length} total profit: ${ribbon.total}`
})
            }
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static  update() {
        try {
            
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static async getAll() {
        try {
            const ribbon=await redis.hgetall('ribbon');
            return ribbon;
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static  delOne() {
        try {
            
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static  delAll() {
        try {
            
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
}

module.exports = Model;