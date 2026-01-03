import { useState } from 'react';
import { invoke } from '@tauri-apps/api/tauri';
import QRCode from 'qrcode.react';
import ReactFlow, { Node, Edge, addEdge, Background, Controls, MiniMap } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './App.css';

const initialNodes: Node[] = [
  { id: '1', position: { x: 100, y: 100 }, data: { label: 'Trigger: New Kaspa Block' }, type: 'input' },
  { id: '2', position: { x: 400, y: 100 }, data: { label: 'Action: Send KAS Tip' } },
  { id: '3', position: { x: 400, y: 300 }, data: { label: 'Action: Notify Discord' } },


const initialEdges: Edge[] = [];

function App() {
  const [address, setAddress] = useState('kaspa:qz735tg8en9nu24yhfpe64rl87suuc9y2hx9r8tyrk2ays0g78tfxdehhdxcs'); // YOUR WALLET — TIPS GO HERE!
  const [balance, setBalance] = useState('Click to load balance');
  const [tipTo, setTipTo] = useState('');
  const [tipAmount, setTipAmount] = useState('0.1');
  const [tipStatus, setTipStatus] = useState('');
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onConnect = (params: any) => setEdges((eds) => addEdge(params, eds));

  const checkBalance = async () => {
    try {
      const result: any = await invoke('get_balance', { address });
      setBalance(result);
    } catch (e) {
      setBalance('Error loading');
    }
  };

  const sendTip = async () => {
    setTipStatus('Mock: Tip sent!');
  };

  return (
    <div className="container">
      <header>
        <h1>🧬 K Flow</h1>
        <p>Kaspa No-Code Automation + Tipping</p>
      </header>

      <section className="wallet">
        <h2>Wallet Balance</h2>
        <input value={address} onChange={(e) => setAddress(e.target.value)} />
        <button onClick={checkBalance}>Load Real Balance</button>
        <p className="balance">{balance}</p>
      </section>

      <section className="tipjar">
        <h2>💸 Tip Jar – Send me KAS!</h2>
        <div className="qr"><QRCode value={address} size={256} bgColor="#1a1a2e" fgColor="#00ff9d" /></div>
        <p className="address">{address}</p>
      </section>

      <section className="sendtip">
        <h2>Send a Tip</h2>
        <input placeholder="Recipient kaspa: address" value={tipTo} onChange={(e) => setTipTo(e.target.value)} />
        <input placeholder="Amount KAS" value={tipAmount} onChange={(e) => setTipAmount(e.target.value)} />
        <button onClick={sendTip}>Send Tip</button>
        <p>{tipStatus}</p>
      </section>

      <section className="flowbuilder">
        <h2>No-Code Flow Builder</h2>
        <div className="flow-container">
          <ReactFlow nodes={nodes} edges={edges} onConnect={onConnect} fitView>
            <Background color="#16213e" gap={16} />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>
      </section>

      <footer>Built for Kaspa • Fastest BlockDAG Automation ⚡</footer>
    </div>
  );
}