import { HtmlValidatorFactory } from './factories/HtmlValidatorFactory';
import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Available actions:");
console.log("A. TagChecker");

rl.question("Select an action (type letter): ", (actionInput) => {

    const key = actionInput.trim().toUpperCase();

    let action: string | undefined;
    if (key === "A") {
        action = "tagChecker";
    }

    if (!action) {
        console.log("Invalid action selected.");
        rl.close();
        return;
    }

    const handler = HtmlValidatorFactory.createHandler(action);

    // HTML will need to be wrapped in quotes to use this functionality.
    // Tests can be run via unit tests in Jest. 
    rl.question("Enter the HTML paragraph to validate: ", (input) => {
        const result = handler.handle(input);
        console.log("\nResult:");
        console.log(result);

        rl.close();
    });
});