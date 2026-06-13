const model=require('./model');

class Controller {
    static async insert(req,res) {
        try {
            const {data} = req.body;
            data.total=0
            if (!data) {
                throw new Error('Empty');
            }
            const responce=await model.insert(data);
            // console.log(responce);
            res.status(205).send('data created');
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static async sell(req,res) {
        try {
            const result=await model.sell(req.body.data);
            if (result.success) {
                res.status(200).send(result.message);
            } else {
                res.status(400).send(result.error);
            }
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static async update(req,res) {
        try {
            
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static async getAll(req,res) {
        try {
            const ribbon=await model.getAll();
            res.status(200).send(ribbon);
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static async delOne(req,res) {
        try {
            
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
    static async delAll(req,res) {
        try {
            
        } catch (err) {
            console.error('Error setting value in Redis:', err);
        }
    }
}

module.exports = Controller;