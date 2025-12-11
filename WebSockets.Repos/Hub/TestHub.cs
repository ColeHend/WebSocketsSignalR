namespace WebSockets.Repos;

using Microsoft.AspNetCore.SignalR;

public class TestHub : Hub
{
    private static readonly HashSet<string> ConnectedClients = new();
    
    public override async Task OnConnectedAsync()
    {
        ConnectedClients.Add(Context.ConnectionId);
        await Clients.Caller.SendAsync("ReceiveMessage", "Server", "Welcome to the chat!");
        await base.OnConnectedAsync();
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        ConnectedClients.Remove(Context.ConnectionId);
        await base.OnDisconnectedAsync(exception);
    }

    public async Task BroadcastMessage(string user, string message)
    {
        await Clients.All.SendAsync("ReceiveMessage", user, message);
    }

    public async Task SendMessage(string toConnectionId, string fromUser, string message)
    {
        await Clients.Client(toConnectionId).SendAsync("PrivateMessage", fromUser, message);
    }

    public async Task SendMessageToCaller(string fromUser, string message)
    {
        await Clients.Caller.SendAsync("ReceiveMessage", fromUser, message);
    }

    public async Task<List<string>> GetConnectedClients()
    {
        return ConnectedClients.ToList();
    }

    public async Task JoinGroup(string groupName)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
        await Clients.Group(groupName).SendAsync("ReceiveMessage", "System", $"{Context.ConnectionId} has joined the group {groupName}.");
    }

    public async Task LeaveGroup(string groupName)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, groupName);
        await Clients.Group(groupName).SendAsync("ReceiveMessage", "System", $"{Context.ConnectionId} has left the group {groupName}.");
    }

    public async Task SendGroupMessage(string groupName, string fromUser, string message)
    {
        await Clients.Group(groupName).SendAsync("ReceiveMessage", fromUser, message);
    }
}