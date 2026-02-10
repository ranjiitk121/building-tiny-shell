interface TransformedInputFailed {
    command: null;
    args:  null
}


interface TransformedInputSuccess {
    command: string;
    args:  string[]
}

export type TransformedInput  = TransformedInputSuccess | TransformedInputFailed;
