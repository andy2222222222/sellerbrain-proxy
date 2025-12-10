const { SellingPartner } = require('amazon-sp-api');

module.exports = async (req, res) => {
  const { operation, endpoint, params = {} } = req.query;
  const spApi = new SellingPartner({
    region: 'na',
    refreshToken: process.env.REFRESH_TOKEN, // We'll add this in Vercel
  });

  try {
    const result = await spApi.callAPI({
      operation,
      endpoint,
      params
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
