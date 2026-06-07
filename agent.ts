class Agent{
    private messages:string[]=[];
    send(message:string){
        this.messages.push(message);
    }
    history(){
        return this.messages;
    }
}

export const agent =new Agent();