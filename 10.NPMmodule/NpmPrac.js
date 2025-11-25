const chalk = require('./node_modules/chalk')
const validator=require("validator");

console.log(chalk.blue("Heelo world!"));
console.log(chalk.green.underline("padhle bhai."));

//validator
// first install the validator using node i validator

console.log(chalk.red.underline.inverse("false"));
const res= validator.isEmail("Dependra@Dependra.com");
console.log(res ? chalk.green.inverse(res): chalk.red.inverse(res));


// to avoid rewritting node path, we need to install nodemon
