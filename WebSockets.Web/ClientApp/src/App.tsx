import './App.scss';
import { Component, createEffect, createSignal, For } from 'solid-js';
import { createChatConnection } from './lib/signalr';
import { ChatHelper } from './hooks/chatHelper';

function Clone<T>(params: T) {
  return JSON.parse(JSON.stringify(params)) as T;
}

const App: Component = () => {
  const connection = createChatConnection();
  const [message, setMessage] = createSignal<string[]>([]);
  const [connectHelper, setConnectHelper] = createSignal<ChatHelper|null>(null);
  connection.start()
    .then(() => {
      setMessage((old) => {
        const newMsg = Clone(old);
        newMsg.push('Connection started');
        return newMsg;
      });
      const chatHelper = new ChatHelper(connection);
      setConnectHelper(chatHelper);

      connection.on('ReceiveMessage', (from: string, msg: string) => {
        setMessage((old) => {
          const newMsg = Clone(old);
          newMsg.push(`${from} - ${msg}`);
          return newMsg;
        });
      });
    })
    .catch(err => {
      setMessage((old) => {
        const newMsg = Clone(old);
        newMsg.push(`Connection error: ${err.toString()}`);
        return newMsg;
      });
    });

  createEffect(() => {
    if (connectHelper()) {
      connectHelper()!.echoMessage('SolidJS Client', 'Hello from SolidJS Client!');
    }
  });

  return (
    <>
      <div>
        <For each={message()}>{(message)=>
          <div>
            <b>Message:</b> {message}
          </div>
        }</For>
        
      </div>
    </>
  );
};

export default App;
