const apiModel = require("../models/apiModel");

async function getProfessionalData(req, res, next) {
	let data;
	try {
		data = await apiModel.getProfessionalData();
	} catch (error) {
		console.error(error);
		throw new Error(error);
	}
	
	res.json(data);
}

module.exports = { getProfessionalData }