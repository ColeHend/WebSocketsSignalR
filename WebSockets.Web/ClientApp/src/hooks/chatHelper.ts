import { HubConnection } from "@microsoft/signalr";

export class ChatHelper {
    private _hub: HubConnection;
    constructor(hub: HubConnection) {
        this._hub = hub;
    }

    public on(eventName: string, callback: (...args: any[]) => void): void {
        this._hub.on(eventName, callback);
    }

    public async sendMessage(user: string, message: string): Promise<void> {
        return this._hub.invoke("SendMessage", user, message);
    }

    public async broadcastMessage(user: string, message: string): Promise<void> {
        return this._hub.invoke("BroadcastMessage", user, message);
    }

    public async echoMessage(from: string, message: string): Promise<string> {
        return this._hub.invoke<string>("SendMessageToCaller", from, message);
    }

    public async joinGroup(groupName: string): Promise<void> {
        return this._hub.invoke("JoinGroup", groupName);
    }

    public async leaveGroup(groupName: string): Promise<void> {
        return this._hub.invoke("LeaveGroup", groupName);
    }

    public async groupMessage(groupName: string, user: string, message: string): Promise<void> {
        return this._hub.invoke("GroupMessage", groupName, user, message);
    }

    public async getConnectedUsers(): Promise<string[]> {
        return this._hub.invoke<string[]>("GetConnectedClients");
    }
}