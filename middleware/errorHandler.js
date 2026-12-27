const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;

    // Handle invalid MongoDB ID
    if (err.name === 'CastError') {
        statusCode = 400;
    }

    // Handle invalid JSON request
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        statusCode = 400;
    }

    res.status(statusCode).json({
        message: err.message || 'Internal Server Error'
    });
};

module.exports = errorHandler;