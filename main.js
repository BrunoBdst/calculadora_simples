function message() {
    console.log("Qual operação deseja fazer?...")
}

function calculator() {
    message();

    const promptFirstNumber = Number(prompt("Digite um número"));
    let userFirstNumber = promptFirstNumber;

    const promptOperation = prompt("Digite uma operação + - * /");
    let userOperation = promptOperation;

    const promptSecondNumber = Number(prompt("Digite outro número"));
    let userSecondNumber = promptSecondNumber;

    let result;

    switch (userOperation) {
        case "+": {
            console.log(result = `${userFirstNumber} + ${userSecondNumber} = ${userFirstNumber + userSecondNumber}`);
            break;
        }
        case "-": {
            console.log(result = `${userFirstNumber} - ${userSecondNumber} = ${userFirstNumber - userSecondNumber}`);
            break;
        }
        case "*": {
            console.log(result = `${userFirstNumber} * ${userSecondNumber} = ${userFirstNumber * userSecondNumber}`);
            break;
        }
        case "/": {
            console.log(result = `${userFirstNumber} / ${userSecondNumber} = ${userFirstNumber / userSecondNumber}`);
            break;
        }
        default: {
           console.log(result = `Operador inválido`);
        }
    }

    const promptCalculateAgain = prompt("Deseja realizar outro calculo? (sim/não)");
    let calculateAgain = promptCalculateAgain ? promptCalculateAgain.toLowerCase() : "não";

    if(calculateAgain === "sim") {
        calculator();
    } else {
        console.log("Encerrando cálculos...")
    }
}
calculator();