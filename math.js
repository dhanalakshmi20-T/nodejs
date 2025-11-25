function sum(...a) {
    return a.reduce((acc, a)=>acc+a, 0);
}
function multiply(...a) {
    return a.reduce((acc, a)=>acc*a, 1);
}
module.exports = {sum, multiply};