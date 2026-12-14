const GREETING = 'Hello world from Docker (v2)!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
