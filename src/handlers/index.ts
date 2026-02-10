import { readdir,  accessSync, constants } from "node:fs";
import {spawnSync } from "child_process"

import { COMMANDS_ACTION_MAP } from '../command_action_map';
import type { TransformedInput } from '../types';


export function handleType({ args }: TransformedInput) {

        if (args === null) {
            console.log(`${args}: not found`);
            return
        }
    
        // TODO: replace args.join 
        if(isBuiltIn(args[0])) {
            console.log(`${args.join()} is a shell builtin`);
            return;
        }
        
        
        const paths: string[] = ( Bun.env.PATH || "" ).split(':'); 
        const executableFile = getExecuteAbleFile({paths, fileName: args[0]})
        
        if (executableFile) {
            console.log(`${args[0]} is ${executableFile}`);
            return;
        }
        
        console.log(`${args[0]}: not found`);
}

function isBuiltIn(command: string):boolean {
    return Object.keys(COMMANDS_ACTION_MAP).includes(command);   
}

function getExecuteAbleFile({ paths, fileName }: {  paths: string[], fileName: string }): string | null {
            let result: string | null = null;
    
            for(let i = 0; i < paths.length; i++) {

            try {
                accessSync(`${paths[i]}/${fileName}`, constants.X_OK);
                result =  paths[i];
                break;
    
            } catch(err) {
            }
        }
        
        return result ? `${result}/${fileName}`: null
}


export function handlerRunExternalProgram({ command, args}: TransformedInput) {
        // TODO: refactor this same checks as in type command
        if (command === null) {
            console.log(`${args}: not found`);
            return
        }
        
        const paths: string[] = ( Bun.env.PATH || "" ).split(':'); 
        const executableFile = getExecuteAbleFile({paths, fileName: command});
        
        if(!executableFile) {
             console.log(`${command}: not found`);
             return;
        }
        
        try {
            // todo: why execFileSync failed
                // execSync(`${command} ${args.join(" ")}`, {
                //     stdio: "inherit"
                // });
                // console.log(`Program was passed ${args.length+1} args (including program name).`);
            // AI code
                    const result = spawnSync(executableFile, args, {


      argv0: command,

    });

    
     if (result.status !== 0) {

      console.log(`Process exited with code ${result.status}`);

    }




        } catch(err) {
            if(err.code) {
                // spawning child process failed
                console.log(err.code);
            }
        }
}
