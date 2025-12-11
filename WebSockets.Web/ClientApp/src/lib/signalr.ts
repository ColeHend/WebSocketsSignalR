import * as signalR from "@microsoft/signalr";

const HUB_URL = "/hubs/chatHub";

export function createChatConnection(accessTokenFactory?: () => string): signalR.HubConnection {
  const builder = new signalR.HubConnectionBuilder()
    .withUrl(HUB_URL, {
      withCredentials: true,
      accessTokenFactory, // if using JWT/Bearer auth; can be undefined
    })
    .withAutomaticReconnect();

  const connection = builder.build();
  return connection;
}
