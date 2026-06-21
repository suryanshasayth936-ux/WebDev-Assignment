const logger = (req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} request made to: ${req.url}`);

    next(); 
};

module.exports = logger;