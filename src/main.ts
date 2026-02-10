import { COMMANDS_ACTION_MAP } from './command_action_map';
import type { TransformedInput } from './types';

while (true) {
    const input = prompt("$");

    if(input === 'exit' || input === null) {
        break;
    }
    
    const { command, args } =getTransformedInput(input);

    if (command) {
         const handler = COMMANDS_ACTION_MAP[command] || COMMANDS_ACTION_MAP['run_external_program'];
         handler({ command, args });
        continue;
    } 
    
    console.log(`${input}: command not found`);
}


function  getTransformedInput(input: string | null): TransformedInput  {
    const result = {
        command: null,
        args: null
    }
    
    if (input === null) {
           return result 
    }
    
    if (input === "") {
        return  result;
    }
    
    const inputArray = input.split(" ");
    const command = inputArray[0];
    
    return {
        command,
        args: inputArray.slice(1)
    }
}

 

