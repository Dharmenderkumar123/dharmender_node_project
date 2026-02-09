const { Request, User, Service } = require('../../../models/ModelRegistry');
const ApiResponse = require('../../utils/apiResponse');

class RequestController {
    
    static async createRequest(req, res) {
        try {
            const { to_user_id, from_user_id, service_id, status } = req.body;
            const newRequest = await Request.createRequest({ to_user_id, from_user_id, service_id, status });
            
            // Get the request with full details
            const requestWithDetails = await Request.getRequestById(newRequest.id);
            
            return ApiResponse.success(res, 'Request created successfully', requestWithDetails, 200);
        } catch (err) {
            return ApiResponse.error(res, 'Error creating request', 500, err.message);
        }
    }

    static async getPendingRequest(req, res) {
        try {
            const { user_id } = req.body;
            const pendingRequests = await Request.getUserPendingRequests(user_id);
            
            // pendingRequests is an array, so just return it directly
            return ApiResponse.success(res, 'Pending requests retrieved successfully', pendingRequests, 200);
        } catch (err) {
            return ApiResponse.error(res, 'Error fetching pending requests', 500, err.message);
        }
    }

    static async updateUserRequestStatus(req, res){
        try {
            const { request_id , user_id , status } = req.body;
            const reqStatus = await Request.updateUserRequestStatus(request_id,user_id,status);
            return ApiResponse.success(res, 'Requests status updated successfully', reqStatus, 200);
        } catch(err) {
            return ApiResponse.error(res, 'Error updating request status', 500, err.message);

        }
    }


}

module.exports = RequestController;