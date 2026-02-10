import { handlerRunExternalProgram, handleType } from './handlers';
import type { TransformedInput } from './types';

export const COMMANDS_ACTION_MAP: Record<string, (input: TransformedInput) => void> = {
    "echo": function (input) {
            const argsString =input.args?.join(' ');
            console.log(argsString);
    },  
    "type": handleType,
    "exit": function () { 
    }, 
    "run_external_program": handlerRunExternalProgram 
};
