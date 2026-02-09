const { DurationModel } = require('../../../models/ModelRegistry');
const ApiResponse = require('../../utils/apiResponse');


class DurationController {
    static async createDuration(req,res){
        try {
            const { request_id, duration, start_time, end_time} = req.body    

            const createdDuration = await DurationModel.createDuration({request_id, duration, start_time, end_time})
            
            return ApiResponse.success(res,'Duration record saved',createdDuration,200);
        } catch(err) {
            return ApiResponse.error(res,'Error creating duration',500,err.message);
        }
    }
}

module.exports = DurationController